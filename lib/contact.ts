export const projectTypeOptions = [
  "Website design & development",
  "Custom software",
  "Web application / dashboard",
  "AI / machine learning",
  "API / automation",
  "SEO / digital support",
  "Not sure yet",
  "Something else"
] as const;

export const budgetOptions = [
  "Not sure yet",
  "Under ₹50,000",
  "₹50,000 – ₹1,50,000",
  "₹1,50,000 – ₹4,00,000",
  "₹4,00,000+",
  "Prefer to discuss"
] as const;

export type ContactPayload = {
  name: string;
  email: string;
  company: string;
  projectType: string;
  budget: string;
  description: string;
  website?: string;
  startedAt?: number;
};

export type ContactErrors = Partial<
  Record<"name" | "email" | "company" | "projectType" | "budget" | "description" | "form", string>
>;

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateContact(payload: ContactPayload): ContactErrors {
  const errors: ContactErrors = {};

  if (!payload.name || payload.name.trim().length < 2) {
    errors.name = "Please enter your name.";
  } else if (payload.name.trim().length > 100) {
    errors.name = "Please keep your name under 100 characters.";
  }

  if (!payload.email || !emailPattern.test(payload.email.trim())) {
    errors.email = "Please enter a valid email address.";
  } else if (payload.email.trim().length > 254) {
    errors.email = "Please use a shorter email address.";
  }

  if (payload.company && payload.company.trim().length > 120) {
    errors.company = "Please keep the company name under 120 characters.";
  }

  if (!payload.projectType) {
    errors.projectType = "Please choose the closest project type.";
  } else if (
    !projectTypeOptions.includes(
      payload.projectType as (typeof projectTypeOptions)[number]
    )
  ) {
    errors.projectType = "Please choose a project type from the list.";
  }

  if (payload.budget && !budgetOptions.includes(payload.budget as (typeof budgetOptions)[number])) {
    errors.budget = "Please choose a budget option from the list.";
  }

  if (!payload.description || payload.description.trim().length < 20) {
    errors.description = "Please share at least a sentence or two about the project.";
  } else if (payload.description.trim().length > 5000) {
    errors.description = "Please keep the project description under 5,000 characters.";
  }

  return errors;
}

export function hasErrors(errors: ContactErrors) {
  return Object.keys(errors).length > 0;
}
