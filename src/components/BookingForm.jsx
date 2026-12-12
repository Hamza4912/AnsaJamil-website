import { useState } from "react";
import { services } from "../data/services";
import { wa } from "../utils/whatsapp";
import { LuSend } from "react-icons/lu";

const PLATFORMS = ["Google Meet", "Zoom", "WhatsApp video call"];

export default function BookingForm({ service, setService }) {
  const [status, setStatus] = useState(null);
  const [sending, setSending] = useState(false);
  const [channel, setChannel] = useState("");
  const [whatsappDraft, setWhatsappDraft] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const f = new FormData(form);
    const contact = String(f.get("c") || "").trim();
    const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact);
    const digits = contact.replace(/\D/g, "");
    const isPhone = /^\+?[\d\s().-]+$/.test(contact) && digits.length >= 7 && digits.length <= 15;

    const contactInput = form.elements.namedItem("c");
    if (channel === "email" && !isEmail) {
      contactInput.setCustomValidity("Enter a valid email address for email booking.");
      contactInput.reportValidity();
      return;
    }
    if (channel === "whatsapp" && !isPhone) {
      contactInput.setCustomValidity("Enter a valid WhatsApp number, including its country code.");
      contactInput.reportValidity();
      return;
    }

    const platform = String(f.get("platform") || "");

    const text = [
      "Appointment inquiry",
      `Name: ${f.get("n")}`,
      `Contact: ${contact}`,
      `For: ${f.get("audience")}`,
      `Service: ${services[service].title}`,
      "Mode: Online",
      `Platform: ${platform}`,
      `Preferred time: ${f.get("t") || "Flexible"}`,
    ].join("\n");

    if (channel === "whatsapp") {
      const link = wa(text);
      window.open(link, "_blank", "noopener,noreferrer");
      setWhatsappDraft(link);
      setStatus({ type: "info", message: "WhatsApp is ready with your booking details. Review the message and press Send to contact Ansa." });
      return;
    }

    setWhatsappDraft("");
    setSending(true);
    setStatus({ type: "loading", message: "Sending your inquiry..." });

    try {
      const response = await fetch("/api/send-booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: f.get("n"),
          contact,
          audience: f.get("audience"),
          service: services[service].title,
          platform,
          preferredTime: f.get("t"),
        }),
      });
      const result = await response.json().catch(() => null);

      if (!response.ok || result?.success !== true) {
        setStatus({
          type: "error",
          message: result?.error || `Email service returned an unexpected response (HTTP ${response.status}). Please try again or contact Ansa directly.`,
        });
        return;
      }

      setStatus({ type: "success", message: "Your booking request was emailed directly to Ansa. She’ll reply using the contact details you provided." });
      form.reset();
      setChannel("");
    } catch {
      setStatus({
        type: "error",
        message: "We couldn't reach the email service. Please try again later or contact Ansa directly.",
      });
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="book">
      <div className="w">
        <h2>Book an online session</h2>
        <p>Sessions are held online. Send an inquiry and I’ll reply with available times. Please don’t include private clinical details here; we’ll talk through them in session.</p>
        <form onSubmit={submit}>
          <input name="n" placeholder="Your name" required autoComplete="name" />

          <label className="booking-label" htmlFor="booking-channel">How would you like to send your booking?</label>
          <select id="booking-channel" required value={channel}
            onChange={(e) => {
              setChannel(e.target.value);
              setStatus(null);
              setWhatsappDraft("");
            }}>
            <option value="" disabled>Choose email or WhatsApp</option>
            <option value="email">Email directly to Ansa</option>
            <option value="whatsapp">WhatsApp message</option>
          </select>

          <input name="c" type={channel === "whatsapp" ? "tel" : "email"}
            placeholder={channel === "whatsapp" ? "Your WhatsApp number (with country code)" : "Your email address"}
            required autoComplete={channel === "whatsapp" ? "tel" : "email"}
            onChange={(e) => e.currentTarget.setCustomValidity("")} />

          <select name="audience" required defaultValue="">
            <option value="" disabled>Who is the session for?</option>
            <option>Child or teen</option>
            <option>Adult</option>
            <option>Parent guidance</option>
          </select>

          <select value={service} onChange={(e) => setService(+e.target.value)}>
            {services.map((s, i) => <option key={s.title} value={i}>{s.title}</option>)}
          </select>

          <select name="platform" required defaultValue="">
            <option value="" disabled>Preferred platform</option>
            {PLATFORMS.map((p) => <option key={p}>{p}</option>)}
          </select>
          <small>Ansa will send the meeting link once your session is confirmed.</small>

          <input name="t" placeholder="Preferred days and times" />

          <button className="btn" type="submit" disabled={sending}>
            <LuSend /> {sending ? "Sending..." : channel === "whatsapp" ? "Continue to WhatsApp" : "Send by email"}
          </button>
          <small>Email bookings are sent directly. WhatsApp opens a prepared message for you to review and send.</small>
          {status && (
            <small className={`form-status form-status-${status.type}`} role={status.type === "error" ? "alert" : "status"}>
              {status.message}
            </small>
          )}
          {whatsappDraft && (
            <a className="btn sm booking-whatsapp-fallback" href={whatsappDraft} target="_blank" rel="noreferrer">
              Open WhatsApp message
            </a>
          )}
        </form>
      </div>
    </section>
  );
}