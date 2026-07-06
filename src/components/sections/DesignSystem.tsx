const colors = [
  { name: "Navy", value: "#06285F", desc: "로고와 핵심 타이틀" },
  { name: "Primary Blue", value: "#2F62E9", desc: "주요 CTA와 활성 상태" },
  { name: "Soft Blue", value: "#D5E6FF", desc: "아이콘 배경" },
  { name: "Pale Blue", value: "#E8F1FF", desc: "안내 카드 배경" },
  { name: "Dark Text", value: "#202A3A", desc: "주요 본문" },
  { name: "Sub Text", value: "#98A6B8", desc: "보조 설명" },
  { name: "Line", value: "#DDE6F2", desc: "경계선" },
  { name: "Background", value: "#F8FBFF", desc: "전체 배경" },
];

const components = [
  "Empty State",
  "Primary CTA",
  "Guide Card",
  "Bottom Navigation",
  "Icon Badge",
  "Status Message",
];

const principles = [
  "입력보다 선택을 우선",
  "화면마다 CTA는 하나",
  "반복 UI는 컴포넌트화",
  "동일한 컬러 토큰 사용",
  "일관된 Navigation",
  "상태를 즉시 이해하는 Empty State",
];

export function DesignSystem() {
  return (
    <section id="design-system" className="section design-system">
      <span className="eyebrow">Plan.B Design System</span>

      <h2 className="section-title">
        필요한 선택만 남기고
        <br />
        고민은 줄였습니다.
      </h2>

      <p className="section-desc">
        여행 계획에 필요한 선택만 남기고, 불필요한 입력과 고민은 줄이는 방향으로
        인터페이스를 설계했습니다.
      </p>

      <div className="system-grid">
        <article className="system-card">
          <h3>Color Token</h3>

          <div className="color-list">
            {colors.map((color) => (
              <div className="color-item" key={color.name}>
                <span
                  className="color-chip"
                  style={{ backgroundColor: color.value }}
                />
                <div>
                  <strong>{color.name}</strong>
                  <p>{color.value} · {color.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </article>

        <article className="system-card">
          <h3>Component</h3>

          <div className="component-list">
            {components.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>

          <div className="principles-card">
            <h4>UX Principles</h4>

            <ul>
              {principles.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </article>
      </div>
    </section>
  );
}
