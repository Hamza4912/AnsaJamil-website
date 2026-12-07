import { useState } from "react";
import { services } from "../data/services";
import { wa } from "../utils/whatsapp";
import { LuSend } from "react-icons/lu";

export default function BookingForm({ service, setService }) {
  const [status, setStatus] = useState(null);
  const [sending, setSending] = useState(false);
  const [channel, setChannel] = useState("email");
  const [whatsappDraft, setWhatsappDraft] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const f = new FormData(form);
    const contact = String(f.get("c") || "").trim();
    const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact);
    const digits = contact.replace(/\D/g, "");
    const isPhone = /^\+?[\d\s().-]+$/.test(contact) && digits.length >= 7 && digits.length <= 15;

    if (channel === "email" && !isEmail) {
      const contactInput = form.elements.namedItem("c");
      contactInput.setCustomValidity("Enter a valid email address for email booking.");
      contactInput.reportValidity();
      return;
    }
    if (channel === "whatsapp" && !isPhone) {
      const contactInput = form.elements.namedItem("c");
      contactInput.setCustomValidity("Enter a valid WhatsApp number, including its country code.");
      contactInput.reportValidity();
      return;
    }

    const text = [
      "Appointment inquiry",
      `Name: ${f.get("n")}`,
      `Contact: ${contact}`,
      `For: ${f.get("w")}`,
      `Service: ${services[service].title}`,
      `Mode: ${f.get("m")}`,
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
          audience: f.get("w"),
          service: services[service].title,
          mode: f.get("m"),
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
        <h2>Book an appointment</h2>
        <p>Send an inquiry and I’ll reply with available times. Please don’t include private clinical details here; we’ll talk through them in session.</p>
        <form onSubmit={submit}>
          <input name="n" placeholder="Your name" required autoComplete="name" />
          <label className="booking-label" htmlFor="booking-channel">How would you like to send your booking?</label>
          <select id="booking-channel" value={channel}
            onChange={(e) => {
              setChannel(e.target.value);
              setStatus(null);
              setWhatsappDraft("");
            }}>
            <option value="email">Email directly to Ansa</option>
            <option value="whatsapp">WhatsApp message</option>
          </select>
          <input name="c" type={channel === "email" ? "email" : "tel"}
            placeholder={channel === "email" ? "Your email address" : "Your WhatsApp number"}
            required autoComplete={channel === "email" ? "email" : "tel"}
            onChange={(e) => e.currentTarget.setCustomValidity("")} />
          <select name="w"><option>Child or teen</option><option>Adult</option><option>Parent guidance</option></select>
          <select value={service} onChange={(e) => setService(+e.target.value)}>
            {services.map((s, i) => <option key={s.title} value={i}>{s.title}</option>)}
          </select>
          <select name="m"><option>Online</option><option>On-site</option></select>
          <input name="t" placeholder="Preferred days and times" />
          <button className="btn" type="submit" disabled={sending}>
            <LuSend /> {sending ? "Sending..." : channel === "email" ? "Send by email" : "Continue to WhatsApp"}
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