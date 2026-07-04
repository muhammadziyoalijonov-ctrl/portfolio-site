const projects = [
  {
    num: "01",
    title: "Zafaron Restaurant",
    desc: "A modern restaurant landing page built with React.js and Tailwind CSS. Features interactive menu tabs, reservation form, and smooth animations.",
    tags: ["React", "Tailwind CSS", "Responsive"],
    github: "https://github.com/muhammadziyoalijonov-ctrl/restaurant",
    featured: true,
  },
  {
    num: "02",
    title: "Change Language App",
    desc: "A multilingual React application with i18next integration supporting English, Russian, and Uzbek languages with smooth language switching.",
    tags: ["React", "i18next", "JavaScript"],
    github: "https://github.com/muhammadziyoalijonov-ctrl/Change-language",
    featured: false,
  },
  {
    num: "03",
    title: "Developer Portfolio",
    desc: "A hacker-style personal portfolio website with typing animation, terminal UI, and fully responsive design built with React and Tailwind.",
    tags: ["React", "Tailwind CSS", "Animation"],
    github: "https://github.com/muhammadziyoalijonov-ctrl",
    featured: false,
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-28 px-[5%] bg-dark-2">
      <div className="max-w-6xl mx-auto">

        <div className="flex items-center gap-4 mb-16">
          <span className="font-mono text-green text-sm">03.</span>
          <h2 className="font-mono text-2xl text-text font-medium">projects</h2>
          <div className="flex-1 h-px bg-green/10 max-w-xs" />
        </div>

        <div className="space-y-6">
          {projects.map((project, i) => (
            <div
              key={i}
              className={`border p-8 bg-dark-3 hover:border-green/50 transition-all group ${
                project.featured ? "border-green/40" : "border-green/15"
              }`}
            >
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">

                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="font-mono text-xs text-green">{project.num}</span>
                    {project.featured && (
                      <span className="font-mono text-[10px] text-dark bg-green px-2 py-0.5">
                        featured
                      </span>
                    )}
                  </div>

                  <h3 className="font-mono text-xl text-text font-medium mb-3 group-hover:text-green transition-colors">
                    {project.title}
                  </h3>

                  <p className="font-mono text-xs text-text-dim leading-relaxed mb-5 max-w-xl">
                    <span className="text-green">{"// "}</span>
                    {project.desc}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag, j) => (
                      <span key={j} className="font-mono text-[10px] text-green border border-green/20 px-2 py-1">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex md:flex-col gap-3">
                  <button
                    onClick={() => window.open(project.github, "_blank")}
                    className="font-mono text-xs text-green border border-green/30 px-4 py-2 hover:bg-green/10 transition-colors text-center"
                  >
                    GitHub
                  </button>
                </div>

              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}