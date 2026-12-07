import nodemailer from "nodemailer";
import { services } from "../../src/data/services.js";
import { EMAIL } from "../../src/utils/email.js";

const audiences = new Set(["Child or teen", "Adult", "Parent guidance"]);
const modes = new Set(["Online", "On-site"]);
const serviceNames = new Set(services.map(({ title }) => title));

const json = (body, status = 200, extraHeaders = {}) =>
  new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      ...extraHeaders,
    },
  });

const field = (value, maxLength) =>
  typeof value === "string" && value.trim().length <= maxLength
    ? value.trim()
    : "";

export default async (request) => {
  if (request.method !== "POST") {
    return json({ error: "Method not allowed." }, 405, { Allow: "POST" });
  }

  let input;
  try {
    input = await request.json();
  } catch {
    return json({ error: "Send the inquiry as valid JSON." }, 400);
  }

  if (!input || typeof input !== "object" || Array.isArray(input)) {
    return json({ error: "The inquiry data is invalid." }, 400);
  }

  const name = field(input.name, 100);
  const contact = field(input.contact, 254);
  const audience = field(input.audience, 50);
  const service = field(input.service, 160);
  const mode = field(input.mode, 20);
  const preferredTime = field(input.preferredTime ?? "", 200);
  const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact);
  const phoneDigits = contact.replace(/\D/g, "");
  const isPhone = /^\+?[\d\s().-]+$/.test(contact) && phoneDigits.length >= 7 && phoneDigits.length <= 15;

  if (
    !name ||
    !contact ||
    (!isEmail && !isPhone) ||
    !audiences.has(audience) ||
    !serviceNames.has(service) ||
    !modes.has(mode) ||
    (input.preferredTime !== undefined && !preferredTime && input.preferredTime !== "")
  ) {
    return json({ error: "Check the inquiry details and try again." }, 400);
  }

  const user = process.env.GMAIL_USER?.trim();
  const password = process.env.GMAIL_APP_PASSWORD?.replace(/\s/g, "");
  if (!user || !password) {
    return json({ error: "Email delivery is not configured yet. Please contact Ansa directly." }, 503);
  }

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: { user, pass: password },
  });

  try {
    await transporter.sendMail({
      from: `"Ansa Jamil Website" <${user}>`,
      to: process.env.BOOKING_EMAIL?.trim() || EMAIL,
      replyTo: isEmail ? contact : undefined,
      subject: "New appointment inquiry",
      text: [
        "A new appointment inquiry was submitted.",
        "",
        `Name: ${name}`,
        `Contact: ${contact}`,
        `For: ${audience}`,
        `Service: ${service}`,
        `Mode: ${mode}`,
        `Preferred time: ${preferredTime || "Flexible"}`,
      ].join("\n"),
    });
  } catch (error) {
    console.error("Booking email delivery failed:", error?.code || "SMTP_SEND_FAILED");
    return json({ error: "Email delivery failed. Please try again later or contact Ansa directly." }, 502);
  }

  return json({ success: true });
};
