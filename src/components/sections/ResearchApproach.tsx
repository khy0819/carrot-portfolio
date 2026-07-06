const approaches = [
  {
    title: "사용자 맥락 파악",
    desc: "사용자가 어떤 상황에서 서비스를 이용하는지 먼저 살펴보고, 화면 흐름 안에서 불편 지점을 찾습니다.",
  },
  {
    title: "상태별 경험 정리",
    desc: "검색 전, 결과 있음, 결과 없음, 오류 등 사용자가 마주하는 상태를 나누어 경험을 설계합니다.",
  },
  {
    title: "개선 방향 제안",
    desc: "구현 화면을 바탕으로 사용자의 행동을 예측하고, 더 자연스러운 정보 구조와 인터랙션을 고민합니다.",
  },
];

export function ResearchApproach() {
  return (
    <section className="section approach">
      <span className="eyebrow">Research Approach</span>
      <h2 className="section-title">
        저는 화면 뒤의
        <br />
        사용자 맥락을 봅니다.
      </h2>

      <div className="approach-grid">
        {approaches.map((item, index) => (
          <article className="approach-card" key={item.title}>
            <strong>0{index + 1}</strong>
            <h3>{item.title}</h3>
            <p>{item.desc}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
