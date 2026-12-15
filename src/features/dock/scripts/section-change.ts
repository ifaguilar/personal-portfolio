import type { SectionId } from "#/config/sections.ts";

type Listener = (id: SectionId | null) => void;

const listeners = new Set<Listener>();

export function onSectionChange(listener: Listener): void {
  listeners.add(listener);
}

export function emitSectionChange(id: SectionId | null): void {
  for (const listener of listeners) {
    listener(id);
  }
}
