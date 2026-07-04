import { useState, useEffect } from "react";

const titles = [
  "Frontend Developer",
  "React Specialist",
  "UI Engineer",
  "Web Developer",
];

export default function Hero() {
  const [titleIndex, setTitleIndex] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = titles[titleIndex];
    let timeout;

    if (!deleting && displayed.length < current.length) {
      timeout = setTimeout(() => {
        setDisplayed(current.slice(0, displayed.length + 1));
      }, 80);
    } else if (!deleting && displayed.length === current.length) {
      timeout = setTimeout(() => setDeleting(true), 2000);
    } else if (deleting && displayed.length > 0) {
      timeout = setTimeout(() => {
        setDisplayed(current.slice(0, displayed.length - 1));
      }, 40);
    } else if (deleting && displayed.length === 0) {
      setDeleting(false);
      setTitleIndex((prev) => (prev + 1) % titles.length);
    }

    return () => clearTimeout(timeout);
  }, [displayed, deleting, titleIndex]);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="home" className="min-h-screen bg-dark flex items-center px-[5%] relative overflow-hidden">

      {/* Grid background */}
      <div className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: "linear-gradient(#00FF41 1px, transparent 1px), linear-gradient(90deg, #00FF41 1px, transparent 1px)",
          backgroundSize: "50px 50px"
        }}
      />

      {/* Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-green/3 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-3xl">

        {/* Status */}
        <div className="flex items-center gap-3 mb-6">
          <div className="w-2 h-2 bg-green rounded-full animate-pulse" />
          <span className="font-mono text-xs text-green tracking-widest uppercase">
            Available for work
          </span>
        </div>

        {/* Greeting */}
        <p className="font-mono text-text-dim text-sm mb-3">
          <span className="text-green">$</span> whoami
        </p>

        {/* Name */}
        <h1 className="font-mono font-semibold text-text leading-tight mb-4"
          style={{ fontSize: "clamp(2.5rem, 6vw, 5rem)" }}>
          Muhammadziyo<br />
          <span className="text-green">Alijonov</span>
        </h1>

        {/* Typing */}
        <div className="flex items-center gap-2 mb-6">
          <span className="font-mono text-text-dim text-sm">
            <span className="text-green">{">"}</span> I am a{" "}
          </span>
          <span className="font-mono text-green text-lg font-medium">
            {displayed}
            <span className="animate-pulse">|</span>
          </span>
        </div>

        {/* Description */}
        <p className="font-mono text-text-dim text-sm leading-relaxed max-w-lg mb-10">
          <span className="text-green">{"// "}</span>
          Building modern, fast, and responsive web applications
          using React.js and Tailwind CSS. Turning ideas into
          clean digital experiences.
        </p>

        {/* Buttons */}
        <div className="flex flex-wrap gap-4">
          <button
            onClick={() => scrollTo("projects")}
            className="font-mono text-xs text-dark bg-green px-8 py-3 hover:bg-green-dim transition-all hover:-translate-y-0.5"
          >
            view_projects()
          </button>
          <button
            onClick={() => scrollTo("contact")}
            className="font-mono text-xs text-green border border-green/40 px-8 py-3 hover:border-green hover:bg-green/5 transition-all"
          >
            contact_me()
          </button>
        </div>

        {/* Terminal line */}
        <div className="mt-12 font-mono text-xs text-text-dim">
          <span className="text-green">$</span> skills --list react tailwind javascript
          <span className="animate-pulse text-green ml-1">█</span>
        </div>

      </div>
    </section>
  );
}