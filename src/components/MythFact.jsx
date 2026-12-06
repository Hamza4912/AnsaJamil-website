import { myths } from "../data/myths";
import { LuLightbulb } from "react-icons/lu";

export default function MythFact() {
  return (
    <div className="panel">
      <h3 className="ph3"><LuLightbulb /> Myth or fact?</h3>
      <p style={{ color: "var(--mute)" }}>Tap a statement to reveal the answer.</p>
      {myths.map((m) => {
        const isMyth = m.a.startsWith("Myth");
        return (
          <details className="myth" key={m.s}>
            <summary>{m.s}</summary>
            <p>
              <span className={`badge ${isMyth ? "mythb" : "fact"}`}>{isMyth ? "Myth" : "Fact"}</span>
              {m.a.replace(/^(Myth|Fact)\.\s*/, "")}
            </p>
          </details>
        );
      })}
    </div>
  );
}