import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { LuSun, LuMoon, LuMenu, LuX } from "react-icons/lu";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [theme, setTheme] = useState(
    () => localStorage.getItem("theme") ||
      (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light")
  );
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("theme", theme);
  }, [theme]);

  const links = [["About", "about"], ["Expertise", "expertise"], ["Services", "services"], ["My Approach", "approach"], ["Resources", "resources"]];
  return (
    <header>
      <nav>
        <Link className="logo" to="/">Ansa Jamil</Link>
        <ul className={open ? "open" : ""} onClick={() => setOpen(false)}>
          {links.map(([t, id]) => <li key={id}><a href={`/#${id}`}>{t}</a></li>)}
          <li><Link to="/blog">Blog</Link></li>
          <li><a href="/#contact">Contact</a></li>
          <li><a className="btn" href="/#book">Book an Appointment</a></li>
        </ul>
        <div className="navr">
          <button className="tt" onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            aria-label="Switch light and dark mode">
            {theme === "dark" ? <LuSun /> : <LuMoon />}
            <span className="lbl">{theme === "dark" ? "Light" : "Dark"}</span>
          </button>
          <button id="mb" onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open}>
            {open ? <LuX /> : <LuMenu />}
          </button>
        </div>
      </nav>
    </header>
  );
}