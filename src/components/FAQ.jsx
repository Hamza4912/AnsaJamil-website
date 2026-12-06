import { faqs } from "../data/faqs";

export default function FAQ() {
  return (
    <section id="faq" className="alt">
      <div className="w" style={{ maxWidth: 760 }}>
        <h2>Frequently asked questions</h2>
        {faqs.map((f) => (
          <details key={f.q}>
            <summary>{f.q}</summary>
            <p style={{ margin: "8px 0 0" }}>{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}