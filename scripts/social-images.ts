import { spawn } from "node:child_process";
import { existsSync } from "node:fs";
import { mkdir, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { setTimeout as sleep } from "node:timers/promises";

import { dev } from "astro";

import type { SocialImage } from "#/features/social-images/constants.ts";

type CdpReply = {
  id?: number;
  method?: string;
  sessionId?: string;
  result?: unknown;
  error?: { message: string };
};

type Browser = {
  send: (
    method: string,
    params?: object,
    sessionId?: string,
  ) => Promise<unknown>;
  waitFor: (method: string, sessionId: string) => Promise<void>;
  close: () => void;
};

const pollIntervalMs = 100;
const pollAttempts = 100;
const poolSize = 4;
const readmeOutput = "generated/github/README.md";
const transparent = { r: 0, g: 0, b: 0, a: 0 };
const chromeExe = "Google/Chrome/Application/chrome.exe";

const chromePaths: Partial<Record<NodeJS.Platform, string[]>> = {
  win32: [
    join(process.env.PROGRAMFILES ?? "", chromeExe),
    join(process.env["PROGRAMFILES(X86)"] ?? "", chromeExe),
    join(process.env.LOCALAPPDATA ?? "", chromeExe),
  ],
  darwin: ["/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"],
  linux: ["/usr/bin/google-chrome", "/usr/bin/google-chrome-stable"],
};

function findChrome(): string {
  const path = chromePaths[process.platform]?.find((candidate) =>
    existsSync(candidate),
  );

  if (!path) {
    throw new Error("Google Chrome is not installed in its default location.");
  }

  return path;
}

function readField(value: unknown, key: string): unknown {
  return typeof value === "object" && value !== null
    ? Reflect.get(value, key)
    : undefined;
}

function readNumber(value: unknown, key: string): number {
  const field = readField(value, key);

  if (typeof field !== "number") {
    throw new TypeError(`Expected a number at "${key}".`);
  }

  return field;
}

function readString(value: unknown, key: string): string {
  const field = readField(value, key);

  if (typeof field !== "string") {
    throw new TypeError(`Expected a string at "${key}".`);
  }

  return field;
}

async function readDebuggerUrl(profile: string, attempt = 0): Promise<string> {
  const portFile = join(profile, "DevToolsActivePort");

  if (existsSync(portFile)) {
    const [port, path] = (await readFile(portFile, "utf8")).split("\n");

    if (port && path) {
      return `ws://127.0.0.1:${port}${path}`;
    }
  }

  if (attempt >= pollAttempts) {
    throw new Error("Chrome did not open its DevTools port.");
  }

  await sleep(pollIntervalMs);

  return readDebuggerUrl(profile, attempt + 1);
}

async function connect(url: string): Promise<Browser> {
  const socket = new WebSocket(url);
  const pending = new Map<number, (reply: CdpReply) => void>();
  const listeners = new Set<(reply: CdpReply) => void>();
  let lastId = 0;

  socket.addEventListener("message", ({ data }) => {
    const reply: CdpReply = JSON.parse(String(data));

    if (reply.id === undefined) {
      listeners.forEach((listener) => listener(reply));
      return;
    }

    pending.get(reply.id)?.(reply);
    pending.delete(reply.id);
  });

  await new Promise((resolve, reject) => {
    socket.addEventListener("open", resolve, { once: true });
    socket.addEventListener("error", reject, { once: true });
  });

  function send(
    method: string,
    params: object = {},
    sessionId?: string,
  ): Promise<unknown> {
    lastId += 1;
    const id = lastId;

    return new Promise((resolve, reject) => {
      pending.set(id, (reply) => {
        if (reply.error) {
          reject(new Error(`${method}: ${reply.error.message}`));
          return;
        }

        resolve(reply.result);
      });
      socket.send(JSON.stringify({ id, method, params, sessionId }));
    });
  }

  function waitFor(method: string, sessionId: string): Promise<void> {
    return new Promise((resolve) => {
      function listener(reply: CdpReply) {
        if (reply.method === method && reply.sessionId === sessionId) {
          listeners.delete(listener);
          resolve();
        }
      }

      listeners.add(listener);
    });
  }

  return { send, waitFor, close: () => socket.close() };
}

type Send = (method: string, params?: object) => Promise<unknown>;

type Clip = {
  x: number;
  y: number;
  width: number;
  height: number;
  scale: number;
};

async function measureContent(send: Send): Promise<Clip> {
  const reply = await send("Runtime.evaluate", {
    expression:
      "(({ left, top, right, bottom }) => ({ x: Math.floor(left), y: Math.floor(top), width: Math.ceil(right) - Math.floor(left), height: Math.ceil(bottom) - Math.floor(top) }))(document.querySelector('main').getBoundingClientRect())",
    returnByValue: true,
  });
  const rect = readField(readField(reply, "result"), "value");

  return {
    x: readNumber(rect, "x"),
    y: readNumber(rect, "y"),
    width: readNumber(rect, "width"),
    height: readNumber(rect, "height"),
    scale: 1,
  };
}

async function capture(
  browser: Browser,
  origin: string,
  userAgent: string,
  image: SocialImage,
): Promise<void> {
  const targetId = readString(
    await browser.send("Target.createTarget", { url: "about:blank" }),
    "targetId",
  );
  const sessionId = readString(
    await browser.send("Target.attachToTarget", { targetId, flatten: true }),
    "sessionId",
  );

  function send(method: string, params?: object): Promise<unknown> {
    return browser.send(method, params, sessionId);
  }

  await send("Page.enable");
  await send("Network.setUserAgentOverride", { userAgent });
  await send("Emulation.setDeviceMetricsOverride", {
    width: image.size.width / image.scale,
    height: image.size.height / image.scale,
    deviceScaleFactor: image.scale,
    mobile: false,
  });
  await send("Emulation.setEmulatedMedia", {
    features: [
      { name: "prefers-color-scheme", value: image.theme },
      { name: "prefers-reduced-motion", value: "reduce" },
    ],
  });

  if (image.capture === "content") {
    await send("Emulation.setDefaultBackgroundColorOverride", {
      color: transparent,
    });
  }

  const loaded = browser.waitFor("Page.loadEventFired", sessionId);
  await send("Page.navigate", { url: `${origin}/social/${image.name}/` });
  await loaded;
  await send("Runtime.evaluate", {
    expression:
      "Promise.all([document.fonts.ready, ...Array.from(document.images, (image) => image.getClientRects().length > 0 ? image.decode().catch(() => {}) : null)]).then(() => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve))))",
    awaitPromise: true,
  });

  const clip =
    image.capture === "content" ? await measureContent(send) : undefined;
  const data = readString(
    await send("Page.captureScreenshot", { format: "png", clip }),
    "data",
  );

  await mkdir(dirname(image.output), { recursive: true });
  await writeFile(image.output, Buffer.from(data, "base64"));
  await browser.send("Target.closeTarget", { targetId });
  process.stdout.write(`${image.output}\n`);
}

async function writeReadme(origin: string): Promise<void> {
  const response = await fetch(`${origin}/social/README.md`);

  if (!response.ok) {
    throw new Error(`Could not build the GitHub README: ${response.status}.`);
  }

  await mkdir(dirname(readmeOutput), { recursive: true });
  await writeFile(readmeOutput, await response.text());
  process.stdout.write(`${readmeOutput}\n`);
}

async function main(): Promise<void> {
  const chromePath = findChrome();
  const profile = await mkdtemp(join(tmpdir(), "social-images-"));
  const server = await dev({
    logLevel: "warn",
    server: { port: 0 },
    devToolbar: { enabled: false },
  });
  const chrome = spawn(
    chromePath,
    [
      "--headless",
      "--remote-debugging-port=0",
      `--user-data-dir=${profile}`,
      "--no-first-run",
      "--hide-scrollbars",
    ],
    { stdio: "ignore" },
  );
  const exited = new Promise((resolve) => chrome.once("exit", resolve));

  try {
    const browser = await connect(await readDebuggerUrl(profile));
    const userAgent = readString(
      await browser.send("Browser.getVersion"),
      "userAgent",
    ).replace("HeadlessChrome", "Chrome");
    const origin = `http://localhost:${server.address.port}`;

    const response = await fetch(`${origin}/social/images.json`);

    if (!response.ok) {
      throw new Error(`Could not list the social images: ${response.status}.`);
    }

    const queue: SocialImage[] = await response.json();

    async function drain(): Promise<void> {
      const image = queue.shift();

      if (!image) {
        return;
      }

      await capture(browser, origin, userAgent, image);
      await drain();
    }

    try {
      await Promise.all(Array.from({ length: poolSize }, drain));
      await writeReadme(origin);
    } finally {
      browser.close();
    }
  } finally {
    chrome.kill();
    await exited;
    await server.stop();
    await rm(profile, { recursive: true, force: true });
  }
}

await main();
