/** Contact form rules, shared by the form (browser) and /api/contact (server). */
export type ContactPayload = {
  name: string;
  company: string;
  /** Email address or WhatsApp number */
  contact: string;
  makes: string;
};

export type ContactErrors = Partial<Record<keyof ContactPayload, string>>;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const isEmail = (v: string) => EMAIL.test(v.trim());

const isPhone = (v: string) =>
  /^[+\d\s().-]+$/.test(v.trim()) && /^\d{8,15}$/.test(v.replace(/\D/g, ""));

export function validateContact(input: Partial<Record<keyof ContactPayload, unknown>>): ContactErrors {
  const text = (v: unknown) => (typeof v === "string" ? v.trim() : "");
  const errors: ContactErrors = {};

  const name = text(input.name);
  if (!name) errors.name = "Please enter your name.";
  else if (name.length > 100) errors.name = "Please use 100 characters or fewer.";

  if (text(input.company).length > 150) errors.company = "Please use 150 characters or fewer.";

  const contact = text(input.contact);
  if (!contact) errors.contact = "Please enter an email or WhatsApp number.";
  else if (contact.length > 200 || !(isEmail(contact) || isPhone(contact)))
    errors.contact = "Enter a full email, or a number with its country code.";

  const makes = text(input.makes);
  if (!makes) errors.makes = "Please tell us what you make.";
  else if (makes.length > 2000) errors.makes = "Please use 2,000 characters or fewer.";

  return errors;
}
