import { LuBadgeCheck } from "react-icons/lu";

export default function Approach() {
  return (
    <section id="approach">
      <div className="w two">
        <div>
          <h2>My therapeutic approach</h2>
          <p>I follow an eclectic approach, blending evidence-informed techniques to fit each person’s needs, goals and circumstances. Behavioral, cognitive, emotional and psychological methods are used where they help, with ACT-informed strategies woven in when appropriate.</p>
          <p>No single approach works for everyone. Good therapy begins with understanding the individual.</p>
        </div>
        <div id="certifications">
          <h3>Certifications</h3>
          {["Acceptance and Commitment Therapy (ACT)", "Group Therapy"].map((c) => (
            <div key={c} className="card cert" style={{ marginBottom: 14 }}>
              <div className="iconbox"><LuBadgeCheck /></div>
              <div><strong>{c}</strong><br />Certified</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}