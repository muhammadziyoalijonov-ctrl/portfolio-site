import { useState, useEffect } from "react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  const links = [
    { id: "about", label: "about" },
    { id: "skills", label: "skills" },
    { id: "projects", label: "projects" },
    { id: "contact", label: "contact" },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 px-[5%] py-4 transition-all duration-300 ${scrolled ? "bg-dark/95 backdrop-blur-md border-b border-green/10" : "bg-transparent"}`}>
      <div className="flex items-center justify-between">
        
        {/* Logo */}
        <div className="font-mono text-green text-lg font-medium">
          <span className="text-text-dim">{"<"}</span>
          MZ
          <span className="text-text-dim">{"/>"}</span>
        </div>

        {/* Desktop links */}
        <ul className="hidden md:flex gap-8 list-none">
          {links.map((link) => (
            <li key={link.id}>
              <button
                onClick={() => scrollTo(link.id)}
                className="font-mono text-sm text-text-dim hover:text-green transition-colors"
              >
                <span className="text-green">./</span>{link.label}
              </button>
            </li>
          ))}
        </ul>

        {/* Hire me button */}
        <button
          onClick={() => scrollTo("contact")}
          className="hidden md:block font-mono text-xs text-dark bg-green px-5 py-2 hover:bg-green-dim transition-colors"
        >
          hire_me()
        </button>

        {/* Mobile menu */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden font-mono text-green text-xl"
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </div>

      {/* Mobile dropdown */}
      {menuOpen && (
        <div className="md:hidden mt-4 border border-green/20 bg-dark-2 p-4">
          {links.map((link) => (
            <button
              key={link.id}
              onClick={() => scrollTo(link.id)}
              className="block w-full text-left font-mono text-sm text-text-dim hover:text-green py-2 transition-colors"
            >
              <span className="text-green">./</span>{link.label}
            </button>
          ))}
        </div>
      )}
    </nav>
  );
}