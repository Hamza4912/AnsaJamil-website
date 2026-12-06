import { useState } from "react";
import { services } from "../data/services";
import { LuSend } from "react-icons/lu";

export default function BookingForm({ service, setService }) {
  const [status, setStatus] = useState(null);
  const [sending, setSending] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const f = new FormData(form);
    const contact = String(f.get("c") || "").trim();
    const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact);

    if (contact.includes("@") && !isEmail) {
      const contactInput = form.elements.namedItem("c");
      contactInput.setCustomValidity("Enter a valid email address or phone number.");
      contactInput.reportValidity();
      return;
    }

    setSending(true);
    setStatus({ type: "loading", message: "Sending your inquiry..." });

    try {
      const response = await fetch("/.netlify/functions/send-booking", {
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
      const result = await response.json();

      if (!response.ok || result.success !== true) {
        setStatus({
          type: "error",
          message: result.error || "We couldn't send your inquiry. Please try again or contact Ansa directly.",
        });
        return;
      }

      setStatus({ type: "success", message: "Your inquiry was sent to Ansa. She’ll reply using the contact details you provided." });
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
          <input name="c" placeholder="Phone number or email" required autoComplete="email"
            onChange={(e) => e.currentTarget.setCustomValidity("")} />
          <select name="w"><option>Child or teen</option><option>Adult</option><option>Parent guidance</option></select>
          <select value={service} onChange={(e) => setService(+e.target.value)}>
            {services.map((s, i) => <option key={s.title} value={i}>{s.title}</option>)}
          </select>
          <select name="m"><option>Online</option><option>On-site</option></select>
          <input name="t" placeholder="Preferred days and times" />
          <button className="btn" type="submit" disabled={sending}>
            <LuSend /> {sending ? "Sending..." : "Send inquiry"}
          </button>
          <small>Please don’t include private clinical details here; we’ll discuss them in session.</small>
          {status && (
            <small className={`form-status form-status-${status.type}`} role={status.type === "error" ? "alert" : "status"}>
              {status.message}
            </small>
          )}
        </form>
      </div>
    </section>
  );
}