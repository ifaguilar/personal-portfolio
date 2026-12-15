import type { FieldErrorKey } from "#/features/contact/form-rules.ts";

export const en = {
  title: "Contact",
  lead: "Hiring remotely? Let's talk.",
  copy: "Copy email",
  copied: "Copied!",
  copyFailed: "Couldn't copy",
  hours: "Working hours",
  both: "Both working",
  onlyMe: "Only me",
  onlyYou: "Only you",
  same: "You're in my time zone, so our workdays line up completely.",
  overlap: "Our 9-to-5s overlap by {h} h, {range} your time.",
  none: "Our 9-to-5s don't overlap, but I can shift my hours for calls.",
  now: "Now",
  yourTime: "Your time · {tz}",
  formTitle: "Send a message",
  formLead: "Tell me about the role, the team or the project.",
  name: "Name",
  namePlaceholder: "Jane Doe",
  emailPlaceholder: "jane@company.com",
  message: "Message",
  messagePlaceholder: "Hi Isaac, we're hiring a full‑stack engineer…",
  response: "I usually reply within 24 hours",
  send: "Send message",
  sending: "Sending…",
  errors: {
    nameMissing: "Enter your name.",
    emailMissing: "Enter your email.",
    emailInvalid: "Enter an email like name@company.com.",
    messageShort: "Write at least 10 characters.",
  } satisfies Record<FieldErrorKey, string>,
  thanks: "Thanks, message received.",
  thanksBody: "I usually reply within 24 hours.",
  another: "Send another",
  failed: "Message not sent.",
  failedBody:
    "Something went wrong on my end. Your message is still here, so you can try again or email me at",
  retry: "Try again",
};

export type ContactCopy = typeof en;
