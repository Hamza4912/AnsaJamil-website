import { Link } from "react-router-dom";
import { posts } from "../data/posts";

export default function BlogList() {
  return (
    <section id="blog">
      <div className="w">
        <h2>Psychology blog</h2>
        <div className="grid">
          {posts.map((p) => (
            <Link key={p.slug} to={`/blog/${p.slug}`} className="card" style={{ textDecoration: "none" }}>
              <h3>{p.title}</h3>
              <p style={{ color: "var(--mute)", fontSize: ".9rem" }}>{p.body.slice(0, 80)}…</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}