const stacks = [
  {
    title: "Frontend",
    items: ["React", "TypeScript", "JavaScript", "HTML", "CSS", "Vite"],
  },
  {
    title: "UX / UI",
    items: ["Figma", "Design System", "User Flow", "Prototyping"],
  },
  {
    title: "Collaboration",
    items: ["Git", "GitHub", "Jira", "Notion"],
  },
];

export function TechStack() {
  return (
    <section id="stack" className="section stack">
      <span className="eyebrow">Skills</span>
      <h2 className="section-title">화면 구현과 협업 도구를 함께 다룹니다.</h2>

      <div className="stack-grid">
        {stacks.map((group) => (
          <article className="stack-card" key={group.title}>
            <h3>{group.title}</h3>
            <div>
              {group.items.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
