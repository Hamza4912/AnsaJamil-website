import { LuCheck } from "react-icons/lu";

const items = ["Clinical Psychology", "Behavior Therapy", "Child & Adolescent Psychology", "Developmental & Behavioral Support", "Psychological Assessment", "Individual & Group Therapy", "Parent Counseling", "Emotional Regulation & Social Skills", "Adult Psychological Support", "Career Guidance"];

export default function Expertise() {
  return (
    <section id="expertise">
      <div className="w">
        <h2>Professional expertise</h2>
        <ul className="tags">{items.map((t) => <li key={t}><LuCheck /> {t}</li>)}</ul>
      </div>
    </section>
  );
}