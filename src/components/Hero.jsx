import { LuCalendarCheck, LuArrowRight, LuBadgeCheck, LuVideo, LuUsers } from "react-icons/lu";

export default function Hero() {
  return (
    <section id="home">
      <div className="w hero">
        <div>
          <h1>A calm space to understand yourself and your child.</h1>
          <p>I’m Ansa Jamil, a Clinical Psychologist and Behavior Therapist. I support children, adolescents, adults and parents through individual therapy, behavior support and guidance, online or in person.</p>
          <div className="actions">
            <a className="btn" href="#book"><LuCalendarCheck /> Book an Appointment</a>
            <a className="btn o" href="#services">See services <LuArrowRight /></a>
          </div>
          <ul className="trust">
            <li><LuBadgeCheck /> ACT and Group Therapy certified</li>
            <li><LuVideo /> Online and on-site</li>
            <li><LuUsers /> Children, teens and adults</li>
          </ul>
        </div>
        <div className="photo">
          <div className="ph">AJ</div>
          <img src="/ansa.jpg" alt="Ansa Jamil" onError={(e) => (e.currentTarget.style.display = "none")} />
        </div>
      </div>
    </section>
  );
}