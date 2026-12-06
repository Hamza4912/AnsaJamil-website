import { wa } from "../utils/whatsapp";
import { FaWhatsapp } from "react-icons/fa";

export default function WhatsAppButton() {
  return (
    <a className="wa btn" style={{ background: "#25a35a", color: "#fff" }} aria-label="Chat on WhatsApp"
      target="_blank" rel="noreferrer" href={wa("Hello Ansa, I’d like to ask about a session.")}>
      <FaWhatsapp size={22} /><span>WhatsApp</span>
    </a>
  );
}