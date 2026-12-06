import { workshops } from "../data/workshops";
import { wa } from "../utils/whatsapp";
import { LuCalendarDays } from "react-icons/lu";
import { FaWhatsapp } from "react-icons/fa";

export default function Workshops() {
  return (
    <section id="workshops" className="alt">
      <div className="w">
        <h2>Workshops & psychoeducation</h2>
        <p>Dates are announced here and on social media. Registration opens a WhatsApp message to me.</p>
        <div className="grid">
          {workshops.map((w) => (
            <div key={w.title} className="card">
              <div className="iconbox"><LuCalendarDays /></div>
              <h3>{w.title}</h3>
              <p>{w.desc}</p>
              <p className="meta">{w.date}</p>
              <a className="btn" target="_blank" rel="noreferrer"
                href={wa(`Hello Ansa, I’d like to register for the workshop: ${w.title}`)}><FaWhatsapp /> Register interest</a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}