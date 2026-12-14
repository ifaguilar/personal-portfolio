import type { SectionId } from "@/config/sections";

type Listener = (id: SectionId | null) => void;

const listeners = new Set<Listener>();

export const onSectionChange = (listener: Listener): void => {
  listeners.add(listener);
};

export const emitSectionChange = (id: SectionId | null): void => {
  for (const listener of listeners) {
    listener(id);
  }
};
