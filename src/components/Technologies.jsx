const groups = [
  {
    title: "Front-end",
    icon: "</>",
    items: ["HTML5", "CSS3", "JavaScript", "TypeScript", "React", "Next.js"],
  },
  {
    title: "Back-end",
    icon: "{}",
    items: ["C#", ".NET 8", "Python", "Node.js", "NestJS", "Express"],
  },
  {
    title: "BIM e automação",
    icon: "▣",
    items: ["Revit API", "MCP (agentes de IA)"],
  },
  {
    title: "Dados",
    icon: "≡",
    items: ["SQL", "PostgreSQL", "SQLite", "Supabase", "Prisma", "Redis"],
  },
  {
    title: "Inteligência artificial",
    icon: "✦",
    items: ["Claude", "Claude Code", "Claude API"],
  },
  {
    title: "Ferramentas",
    icon: "⚙",
    items: ["Git", "GitHub", "GitHub Actions", "xUnit", "VS Code"],
  },
];

function handleMouseMove(event) {
  const rect = event.currentTarget.getBoundingClientRect();
  event.currentTarget.style.setProperty("--mx", `${event.clientX - rect.left}px`);
  event.currentTarget.style.setProperty("--my", `${event.clientY - rect.top}px`);
}

export default function Technologies() {
  return (
    <section className="section" id="tecnologias">
      <div className="container reveal">
        <p className="section-label">
          <span className="mono">02.</span> Tecnologias
        </p>
        <h3 className="section-title">Stack principal</h3>

        <div className="skills-grid">
          {groups.map((group) => (
            <article
              className={`skill-card ${group.learning ? "learning" : ""}`}
              key={group.title}
              onMouseMove={handleMouseMove}
            >
              <span className="skill-icon mono" aria-hidden="true">
                {group.icon}
              </span>
              <h4>{group.title}</h4>
              <ul>
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
