export const CONTACT_LIMITS = {
  name: 100,
  email: 254,
  message: 2000,
} as const;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export type ContactInput = {
  name: string;
  email: string;
  message: string;
};

export type ContactValidation =
  | { ok: true; value: ContactInput; isBot: boolean }
  | { ok: false; error: string };

/*
  Shared by the form (instant feedback) and by the API route (the real check:
  never trust the browser). The "website" field is a honeypot: it is hidden
  from humans, so a filled value means the sender is a bot.
*/
export function validateContact(input: unknown): ContactValidation {
  if (typeof input !== "object" || input === null) {
    return { ok: false, error: "Invalid request." };
  }

  const raw = input as Record<string, unknown>;

  const name = typeof raw.name === "string" ? raw.name.trim() : "";
  const email = typeof raw.email === "string" ? raw.email.trim() : "";
  const message = typeof raw.message === "string" ? raw.message.trim() : "";
  const isBot = typeof raw.website === "string" && raw.website.trim() !== "";

  if (name.length === 0 || name.length > CONTACT_LIMITS.name) {
    return { ok: false, error: `Name is required (max ${CONTACT_LIMITS.name} characters).` };
  }

  if (email.length > CONTACT_LIMITS.email || !EMAIL_PATTERN.test(email)) {
    return { ok: false, error: "Please enter a valid email address." };
  }

  if (message.length === 0 || message.length > CONTACT_LIMITS.message) {
    return { ok: false, error: `Message is required (max ${CONTACT_LIMITS.message} characters).` };
  }

  return { ok: true, value: { name, email, message }, isBot };
}
