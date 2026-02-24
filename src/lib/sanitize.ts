/** Escape characters that are unsafe inside HTML strings. */
export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#x27;");
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const ALLOWED_BUSINESS_TYPES = new Set([
  "HVAC",
  "Plumbing",
  "Electrical",
  "Lawn Care",
  "Roofing",
  "Painting",
  "Other",
]);

export type ValidationError = { field: string; message: string };

export function validateWaitlistInput(raw: {
  name?: unknown;
  email?: unknown;
  businessType?: unknown;
}): { error: ValidationError } | { name: string; email: string; businessType: string | null } {
  const name = typeof raw.name === "string" ? raw.name.trim().slice(0, 100) : "";
  const email = typeof raw.email === "string" ? raw.email.trim().toLowerCase().slice(0, 254) : "";
  const businessType =
    typeof raw.businessType === "string" && ALLOWED_BUSINESS_TYPES.has(raw.businessType)
      ? raw.businessType
      : null;

  if (!name) return { error: { field: "name", message: "Name is required." } };
  if (!email || !EMAIL_RE.test(email))
    return { error: { field: "email", message: "A valid email is required." } };

  return { name, email, businessType };
}

export function validateDemoInput(raw: {
  name?: unknown;
  email?: unknown;
  phone?: unknown;
}): { error: ValidationError } | { name: string; email: string; phone: string | null } {
  const name = typeof raw.name === "string" ? raw.name.trim().slice(0, 100) : "";
  const email = typeof raw.email === "string" ? raw.email.trim().toLowerCase().slice(0, 254) : "";
  const phone =
    typeof raw.phone === "string" && raw.phone.trim()
      ? raw.phone.trim().slice(0, 30)
      : null;

  if (!name) return { error: { field: "name", message: "Name is required." } };
  if (!email || !EMAIL_RE.test(email))
    return { error: { field: "email", message: "A valid email is required." } };

  return { name, email, phone };
}

export function validateSubscribeInput(raw: {
  email?: unknown;
}): { error: ValidationError } | { email: string } {
  const email = typeof raw.email === "string" ? raw.email.trim().toLowerCase().slice(0, 254) : "";

  if (!email || !EMAIL_RE.test(email))
    return { error: { field: "email", message: "A valid email is required." } };

  return { email };
}
