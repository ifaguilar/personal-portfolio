export const DEFAULT_SUBJECT = "New Portfolio Contact";

export const CONTACT_FORM_MAX_LENGTHS = {
  fullName: 100,
  email: 254,
  subject: 150,
  message: 2000,
} as const;

export const CONTACT_FORM_MIN_LENGTHS = {
  fullName: 2,
  message: 10,
} as const;
