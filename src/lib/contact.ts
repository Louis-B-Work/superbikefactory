export interface ContactInput {
  name: string;
  email: string;
  phone: string;
  topic: string;
  message: string;
  consent: boolean;
}

export type ContactErrors = Partial<Record<keyof ContactInput, string>>;

export const contactTopics = [
  "Getting a finance quote",
  "An existing application",
  "Something else",
] as const;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Checks the contact form. Returns an error per invalid field; empty means valid. */
export function validateContact(values: ContactInput): ContactErrors {
  const errors: ContactErrors = {};
  if (values.name.trim().length < 2) errors.name = "Enter your name.";
  if (!values.email.trim()) errors.email = "Enter your email address.";
  else if (!EMAIL.test(values.email.trim())) errors.email = "Enter a valid email address.";
  if (values.phone.trim() && values.phone.replace(/[^\d]/g, "").length < 10) {
    errors.phone = "Enter a valid phone number, or leave this blank.";
  }
  if (!contactTopics.includes(values.topic as (typeof contactTopics)[number])) errors.topic = "Choose a topic.";
  if (values.message.trim().length < 10) errors.message = "Tell us a little more about how we can help.";
  if (!values.consent) errors.consent = "Please confirm you're happy for us to contact you about your message.";
  return errors;
}
