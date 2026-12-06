import { wa } from "../utils/whatsapp";
import { EMAIL, gmailComposeLink } from "../utils/email";
import { FaEnvelope, FaWhatsapp } from "react-icons/fa";

export default function Contact() {
  return (
    <section id="contact" className="alt">
      <div className="w">
        <h2>Contact me</h2>
        <p>The quickest way to reach me is WhatsApp. I usually reply within a day.</p>
        <a className="btn" target="_blank" rel="noreferrer" href={wa("Hello Ansa, I’d like to ask about a session.")}>
          <FaWhatsapp /> Message on WhatsApp
        </a>
        <a className="btn o" href={gmailComposeLink("Session inquiry")} target="_blank" rel="noreferrer">
          <FaEnvelope /> Email {EMAIL}
        </a>
      </div>
    </section>
  );
}