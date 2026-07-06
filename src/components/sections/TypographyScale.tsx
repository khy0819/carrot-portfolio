const types = [
  {
    name: "Display",
    spec: "64px · Bold",
    sample: "Plan.B",
    className: "type-row-display",
  },
  {
    name: "Heading",
    spec: "32px · Semibold",
    sample: "AI 여행 추천",
    className: "type-row-heading",
  },
  {
    name: "Body",
    spec: "16px · Regular",
    sample: "사용자 취향을 학습한 AI가 최적 코스를 추천합니다.",
    className: "type-row-body",
  },
  {
    name: "Label",
    spec: "12px · Medium",
    sample: 'GapRecommendationCard · props.variant = "ai"',
    className: "type-row-label",
  },
];

export function TypographyScale() {
  return (
    <section className="section typography-scale">
      <span className="eyebrow">Typography Scale</span>

      <div className="type-panel">
        {types.map((type) => (
          <div className={`type-row ${type.className}`} key={type.name}>
            <strong>{type.name}</strong>
            <span>{type.spec}</span>
            <p>{type.sample}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
