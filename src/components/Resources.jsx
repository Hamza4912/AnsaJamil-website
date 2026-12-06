import { resources } from "../data/resources";
import { wa } from "../utils/whatsapp";
import { LuFileText, LuDownload } from "react-icons/lu";

export default function Resources() {
  return (
    <section id="resources" className="alt">
      <div className="w">
        <h2>Resources library</h2>
        <p>Worksheets for parents and individuals. Ask for any of them and I’ll send it over on WhatsApp.</p>
        <div className="grid">
          {resources.map((r) => (
            <div key={r.title} className="card">
              <div className="iconbox"><LuFileText /></div>
              <h3>{r.title}</h3>
              <p style={{ color: "var(--mute)" }}>{r.desc}</p>
              <a className="btn o" target="_blank" rel="noreferrer"
                href={wa(`Hello Ansa, could you send me the worksheet: ${r.title}`)}><LuDownload /> Request this</a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}