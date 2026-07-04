const skillGroups = [
  {
    category: "Frontend",
    skills: [
      { name: "React.js", level: 90 },
      { name: "JavaScript", level: 85 },
      { name: "Tailwind CSS", level: 92 },
      { name: "HTML5 / CSS3", level: 95 },
    ],
  },
  {
    category: "Tools",
    skills: [
      { name: "Git / GitHub", level: 80 },
      { name: "Vite", level: 85 },
      { name: "VS Code", level: 95 },
      { name: "Figma", level: 70 },
    ],
  },
  {
    category: "Learning",
    skills: [
      { name: "Next.js", level: 50 },
      { name: "TypeScript", level: 45 },
      { name: "Node.js", level: 40 },
      { name: "REST API", level: 65 },
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="py-28 px-[5%] bg-dark">
      <div className="max-w-6xl mx-auto">

        {/* Section title */}
        <div className="flex items-center gap-4 mb-16">
          <span className="font-mono text-green text-sm">02.</span>
          <h2 className="font-mono text-2xl text-text font-medium">skills</h2>
          <div className="flex-1 h-px bg-green/10 max-w-xs" />
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {skillGroups.map((group, i) => (
            <div key={i} className="border border-green/20 p-6 bg-dark-3 hover:border-green/40 transition-colors">

              {/* Category header */}
              <div className="flex items-center gap-2 mb-6">
                <span className="text-green font-mono text-xs">{">"}</span>
                <h3 className="font-mono text-sm text-green">{group.category}</h3>
              </div>

              {/* Skills */}
              <div className="space-y-4">
                {group.skills.map((skill, j) => (
                  <div key={j}>
                    <div className="flex justify-between mb-1">
                      <span className="font-mono text-xs text-text">{skill.name}</span>
                      <span className="font-mono text-xs text-green">{skill.level}%</span>
                    </div>
                    <div className="h-1 bg-gray rounded-full overflow-hidden">
                      <div
                        className="h-full bg-green rounded-full transition-all duration-1000"
                        style={{ width: `${skill.level}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>

            </div>
          ))}
        </div>

        {/* Tech stack icons row */}
        <div className="mt-12 flex flex-wrap gap-3">
          {["React", "JavaScript", "Tailwind", "HTML5", "CSS3", "Git", "Vite", "Figma"].map((tech, i) => (
            <span key={i} className="font-mono text-xs text-green border border-green/20 px-3 py-1.5 hover:bg-green/5 transition-colors">
              {tech}
            </span>
          ))}
        </div>

      </div>
    </section>
  );
}