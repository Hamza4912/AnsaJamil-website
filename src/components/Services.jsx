import { useState } from "react";
import { services } from "../data/services";
import { LuUser, LuPuzzle, LuVideo, LuBrain, LuMessageCircle, LuUsers, LuHeart, LuClipboardList, LuMapPin, LuCompass, LuChevronDown } from "react-icons/lu";

const icons = [LuUser, LuPuzzle, LuVideo, LuBrain, LuMessageCircle, LuUsers, LuHeart, LuClipboardList, LuMapPin, LuCompass];

export default function Services({ onPick }) {
  const [open, setOpen] = useState(null);
  return (
    <section id="services" className="alt">
      <div className="w">
        <h2>Services</h2>
        <p>Tap a card to see what the service involves.</p>
        <div className="grid">
          {services.map((s, i) => {
            const Icon = icons[i];
            return (
              <button key={s.title} className="card" aria-expanded={open === i}
                onClick={() => setOpen(open === i ? null : i)}>
                <div className="iconbox"><Icon /></div>
                <h3>{s.title}</h3>
                <span style={{ color: "var(--mute)", fontSize: ".9rem" }}>{s.tag}</span>
                {open === i && (
                  <div className="more">
                    {s.desc}<br /><br />
                    <a className="btn sm" href="#book" onClick={() => onPick(i)}>Book now</a>
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}