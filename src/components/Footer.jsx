import { NUM } from "../utils/whatsapp";
import { EMAIL, gmailComposeLink } from "../utils/email";
import { FaInstagram, FaFacebookF, FaLinkedinIn, FaWhatsapp } from "react-icons/fa";

export default function Footer() {
  const bold = { color: "var(--bg)" };
  return (
    <footer>
      <div className="w">
        <div>
          <strong style={bold}>Ansa Jamil</strong><br />Clinical Psychologist & Behavior Therapist<br />
          <FaWhatsapp style={{ verticalAlign: "-2px" }} /> +{NUM}
          <a href={gmailComposeLink("Contact Ansa")}>{EMAIL}</a>
          <div className="soc">
            <a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram"><FaInstagram /></a>
            <a href="https://facebook.com" target="_blank" rel="noreferrer" aria-label="Facebook"><FaFacebookF /></a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" aria-label="LinkedIn"><FaLinkedinIn /></a>
          </div>
        </div>
        <div>
          <strong style={bold}>Quick links</strong>
          <a href="/#services">Services</a><a href="/blog">Blog</a><a href="/#book">Book an appointment</a><a href="/#faq">FAQs</a>
        </div>
        <div>
          <details><summary>Privacy policy</summary><p>Details you send through the inquiry form or WhatsApp are used only to reply and arrange sessions. They are not sold or shared. Session information is kept confidential, within the limits of professional ethics and the law.</p></details>
          <details><summary>Professional disclaimer</summary><p>This website offers general information and is not a substitute for assessment or treatment. Quizzes are for reflection only. If you or someone else is in immediate danger, contact local emergency services.</p></details>
        </div>
      </div>
    </footer>
  );
}