import { useParams, Link } from "react-router-dom";
import { posts } from "../data/posts";

export default function BlogPost() {
  const { slug } = useParams();
  const post = posts.find((p) => p.slug === slug);
  if (!post) return <section><div className="w"><p>Article not found.</p><Link to="/blog">Back to blog</Link></div></section>;
  return (
    <section>
      <div className="w">
        <Link to="/blog">← All articles</Link>
        <h1 style={{ marginTop: 20 }}>{post.title}</h1>
        <p style={{ color: "var(--mute)" }}>{post.date}</p>
        <p style={{ maxWidth: "62ch" }}>{post.body}</p>
        <p style={{ color: "var(--mute)", fontSize: ".85rem" }}>This article is for general information and is not a substitute for professional assessment.</p>
      </div>
    </section>
  );
}