export const fieldNames = ["name", "email", "message"] as const;

export type FieldName = (typeof fieldNames)[number];

export const fieldErrorKeys = [
  "nameMissing",
  "emailMissing",
  "emailInvalid",
  "messageShort",
] as const;

export type FieldErrorKey = (typeof fieldErrorKeys)[number];

export const limits = {
  name: { min: 2, max: 100 },
  email: { max: 254 },
  message: { min: 10, max: 2000 },
} as const;

export const emailPattern = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

export function checkField(
  name: FieldName,
  rawValue: string,
): FieldErrorKey | null {
  const value = rawValue.trim();

  if (name === "name") {
    return value.length < limits.name.min ? "nameMissing" : null;
  }

  if (name === "email") {
    if (!value) {
      return "emailMissing";
    }

    return emailPattern.test(value) ? null : "emailInvalid";
  }

  return value.length < limits.message.min ? "messageShort" : null;
}

export function isFieldErrorKey(value: string): value is FieldErrorKey {
  return fieldErrorKeys.some((key) => key === value);
}

export function isFieldName(value: string): value is FieldName {
  return fieldNames.some((name) => name === value);
}

export type FieldKeys = Partial<Record<FieldName, FieldErrorKey>>;
