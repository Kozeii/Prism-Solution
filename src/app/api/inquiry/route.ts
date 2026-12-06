import { Resend } from "resend";

const recipient = "prismsolutions0@gmail.com";
const sender = "onboarding@resend.dev";
const subject = "New Project Inquiry — Prism Solution";
const maxNameLength = 120;
const maxEmailLength = 254;
const maxCompanyLength = 160;
const maxProjectDetailsLength = 5000;

const allowedServices = new Set([
  "Custom Software Development",
  "Website Development",
  "Web Application Development",
  "Business Automation",
  "UI/UX Design",
  "Other",
]);

const allowedBudgets = new Set([
  "Not decided yet",
  "Below ₱10,000",
  "₱10,000–₱30,000",
  "₱30,000–₱50,000",
  "₱50,000–₱100,000",
  "Above ₱100,000",
]);

const allowedFields = new Set([
  "fullName",
  "email",
  "companyName",
  "service",
  "budget",
  "projectDetails",
  "websiteConfirm",
]);

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function optionalText(value: unknown): string | null {
  if (value === undefined) return "";
  return typeof value === "string" ? value.trim() : null;
}

function invalidRequest() {
  return Response.json(
    {
      success: false,
      error: "Please check your inquiry details and try again.",
    },
    { status: 400 },
  );
}

export async function POST(request: Request) {
  let payload: unknown;

  try {
    payload = await request.json();
  } catch {
    return Response.json(
      { success: false, error: "The request body must be valid JSON." },
      { status: 400 },
    );
  }

  if (!isRecord(payload)) return invalidRequest();
  if (Object.keys(payload).some((field) => !allowedFields.has(field))) {
    return invalidRequest();
  }

  if (
    payload.websiteConfirm !== undefined &&
    typeof payload.websiteConfirm !== "string"
  ) {
    return invalidRequest();
  }

  if (
    typeof payload.websiteConfirm === "string" &&
    payload.websiteConfirm.trim().length > 0
  ) {
    return invalidRequest();
  }

  const fullName = optionalText(payload.fullName);
  const email = optionalText(payload.email);
  const companyName = optionalText(payload.companyName);
  const service = optionalText(payload.service);
  const budget = optionalText(payload.budget);
  const projectDetails = optionalText(payload.projectDetails);

  if (
    fullName === null ||
    email === null ||
    companyName === null ||
    service === null ||
    budget === null ||
    projectDetails === null
  ) {
    return invalidRequest();
  }

  const isValidEmail =
    email.length <= maxEmailLength &&
    /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);

  if (
    fullName.length === 0 ||
    fullName.length > maxNameLength ||
    !isValidEmail ||
    companyName.length > maxCompanyLength ||
    !allowedServices.has(service) ||
    (budget !== "" && !allowedBudgets.has(budget)) ||
    projectDetails.length === 0 ||
    projectDetails.length > maxProjectDetailsLength
  ) {
    return invalidRequest();
  }

  const apiKey = process.env.RESEND_API_KEY;

  if (!apiKey) {
    return Response.json(
      {
        success: false,
        error:
          "The inquiry service is temporarily unavailable. Please try again later or email us directly.",
      },
      { status: 503 },
    );
  }

  const text = [
    `Full Name: ${fullName}`,
    `Email Address: ${email}`,
    `Company / Business Name: ${companyName || "Not provided"}`,
    `Service Interested In: ${service}`,
    `Project Budget: ${budget || "Not provided"}`,
    "",
    "Project Details:",
    projectDetails,
  ].join("\n");

  try {
    const resend = new Resend(apiKey);
    const { data, error } = await resend.emails.send({
      from: sender,
      to: recipient,
      replyTo: email,
      subject,
      text,
    });

    if (error || !data?.id) {
      console.error("Resend did not accept the inquiry email.");
      return Response.json(
        {
          success: false,
          error:
            "We couldn't send your inquiry right now. Please try again or email us directly.",
        },
        { status: 502 },
      );
    }

    return Response.json({ success: true });
  } catch {
    console.error("The inquiry email request to Resend failed.");
    return Response.json(
      {
        success: false,
        error:
          "We couldn't send your inquiry right now. Please try again or email us directly.",
      },
      { status: 502 },
    );
  }
}
