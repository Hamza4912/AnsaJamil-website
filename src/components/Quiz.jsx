import { useState } from "react";
import { questions, options } from "../data/quiz";
import { LuBrain } from "react-icons/lu";

export default function Quiz() {
  const [ans, setAns] = useState({});
  const [msg, setMsg] = useState("");

  const submit = () => {
    if (Object.keys(ans).length < questions.length) return setMsg("Please answer all five questions.");
    const t = Object.values(ans).reduce((a, b) => a + b, 0);
    setMsg(
      t <= 3 ? "Your answers suggest you’re coping fairly steadily. Keep up the routines that help you."
      : t <= 7 ? "You may be carrying some stress. Small steps like rest, movement and talking to someone can help."
      : "Several answers point to ongoing strain. Talking with a professional could really help, and I’m happy to talk."
    );
  };

  return (
    <div className="panel">
      <h3 className="ph3"><LuBrain /> Quick stress check-in</h3>
      <p style={{ color: "var(--mute)" }}>Five questions for self-reflection. This is educational and not a diagnosis.</p>
      {questions.map((q, i) => (
        <div className="qitem" key={i}>
          <p className="qtext"><span className="qn">{i + 1}</span>{q.q}</p>
          <div className="opts">
            {options.map((o, j) => (
              <label className="opt" key={o}>
                <input type="radio" name={`q${i}`}
                  onChange={() => setAns({ ...ans, [i]: q.reverse ? 2 - j : j })} />
                <span>{o}</span>
              </label>
            ))}
          </div>
        </div>
      ))}
      <p style={{ marginTop: 18 }}>
        <button className="btn" type="button" onClick={submit}>See my reflection</button>
      </p>
      {msg && <div className="result">{msg}</div>}
    </div>
  );
}