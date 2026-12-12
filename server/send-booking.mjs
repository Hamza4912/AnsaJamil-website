import nodemailer from "nodemailer";
import { services } from "../src/data/services.js";
import { EMAIL } from "../src/utils/email.js";

const audiences = new Set(["Child or teen", "Adult", "Parent guidance"]);
const platforms = new Set(["Google Meet", "Zoom", "WhatsApp video call"]);
const serviceNames = new Set(services.map(({ title }) => title));

const field = (value, maxLength) =>
  typeof value === "string" && value.trim().length <= maxLength
    ? value.trim()
    : "";

export async function sendBooking(input) {
  if (!input || typeof input !== "object" || Array.isArray(input)) {
    return { status: 400, body: { error: "The inquiry data is invalid." } };
  }

  const name = field(input.name, 100);
  const contact = field(input.contact, 254);
  const audience = field(input.audience, 50);
  const service = field(input.service, 160);
  const platform = field(input.platform, 40);
  const preferredTime = field(input.preferredTime ?? "", 200);
  const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact);
  const phoneDigits = contact.replace(/\D/g, "");
  const isPhone =
    /^\+?[\d\s().-]+$/.test(contact) &&
    phoneDigits.length >= 7 &&
    phoneDigits.length <= 15;

  if (
    !name ||
    !contact ||
    (!isEmail && !isPhone) ||
    !audiences.has(audience) ||
    !serviceNames.has(service) ||
    !platforms.has(platform) ||
    (input.preferredTime !== undefined && !preferredTime && input.preferredTime !== "")
  ) {
    return {
      status: 400,
      body: { error: "Check the inquiry details and try again." },
    };
  }

  const user = process.env.GMAIL_USER?.trim();
  const password = process.env.GMAIL_APP_PASSWORD?.replace(/\s/g, "");
  if (!user || !password) {
    return {
      status: 503,
      body: { error: "Email delivery is not configured yet. Please contact Ansa directly." },
    };
  }

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: { user, pass: password },
  });

  try {
    await transporter.sendMail({
      from: `"Ansa Jamil Website" <${user}>`,
      to: EMAIL,
      replyTo: isEmail ? contact : undefined,
      subject: "New online session inquiry",
      text: [
        "A new online session inquiry was submitted.",
        "",
        `Name: ${name}`,
        `Contact: ${contact}`,
        `For: ${audience}`,
        `Service: ${service}`,
        "Mode: Online",
        `Platform: ${platform}`,
        `Preferred time: ${preferredTime || "Flexible"}`,
      ].join("\n"),
    });
  } catch (error) {
    console.error("Booking email delivery failed:", error?.code || "SMTP_SEND_FAILED");
    return {
      status: 502,
      body: { error: "Email delivery failed. Please try again later or contact Ansa directly." },
    };
  }

  return { status: 200, body: { success: true } };
}