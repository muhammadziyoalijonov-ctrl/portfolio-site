export default function About() {
  const stats = [
    { num: "2+", label: "Years Experience" },
    { num: "10+", label: "Projects Done" },
    { num: "5+", label: "Happy Clients" },
    { num: "100%", label: "Code Quality" },
  ];

  return (
    <section id="about" className="py-28 px-[5%] bg-dark-2">
      <div className="max-w-6xl mx-auto">

        {/* Section title */}
        <div className="flex items-center gap-4 mb-16">
          <span className="font-mono text-green text-sm">01.</span>
          <h2 className="font-mono text-2xl text-text font-medium">about_me</h2>
          <div className="flex-1 h-px bg-green/10 max-w-xs" />
        </div>

        <div className="grid md:grid-cols-2 gap-16 items-center">

          {/* Visual */}
          <div className="relative">
            <div className="border border-green/20 p-8 bg-dark-3 relative">
              {/* Corner decorations */}
              <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-green" />
              <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-green" />
              <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-green" />
              <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-green" />

              {/* Terminal window */}
              <div className="font-mono text-sm">
                <div className="flex items-center gap-2 mb-6 pb-4 border-b border-green/10">
                  <div className="w-3 h-3 rounded-full bg-red-500/70" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/70" />
                  <div className="w-3 h-3 rounded-full bg-green/70" />
                  <span className="text-text-dim text-xs ml-2">about.js</span>
                </div>

                <p className="text-text-dim mb-1">
                  <span className="text-green">const</span>{" "}
                  <span className="text-text">developer</span> = {"{"}
                </p>
                <p className="text-text-dim pl-4 mb-1">
                  name: <span className="text-green">"Muhammadziyo"</span>,
                </p>
                <p className="text-text-dim pl-4 mb-1">
                  location: <span className="text-green">"Andijon, UZ"</span>,
                </p>
                <p className="text-text-dim pl-4 mb-1">
                  role: <span className="text-green">"Frontend Dev"</span>,
                </p>
                <p className="text-text-dim pl-4 mb-1">
                  focus: <span className="text-green">"React.js"</span>,
                </p>
                <p className="text-text-dim pl-4 mb-1">
                  available: <span className="text-green">true</span>,
                </p>
                <p className="text-text-dim">{"}"}</p>
              </div>
            </div>
          </div>

          {/* Text */}
          <div>
            <p className="font-mono text-text-dim text-sm leading-relaxed mb-6">
              <span className="text-green">{"// "}</span>
              Hi! I'm a Frontend Developer from Andijon, Uzbekistan.
              I specialize in building modern web applications with
              React.js and Tailwind CSS.
            </p>
            <p className="font-mono text-text-dim text-sm leading-relaxed mb-10">
              <span className="text-green">{"// "}</span>
              I love turning complex problems into simple, beautiful,
              and intuitive designs. When I'm not coding, I'm
              learning new technologies and improving my skills.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-4">
              {stats.map((s, i) => (
                <div key={i} className="border border-green/20 p-4 bg-dark-3 hover:border-green/50 transition-colors">
                  <div className="font-mono text-2xl text-green font-semibold">{s.num}</div>
                  <div className="font-mono text-xs text-text-dim mt-1">{s.label}</div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}