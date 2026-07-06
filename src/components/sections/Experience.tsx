const experiences = [
  {
    title: "대한민국 대학생 교육기부단 부산·경남권역",
    role: "26기 재무회계 팀장",
    desc: "부산·경남권역 재무회계 팀장으로 활동하며 예산 관리, 행사 운영 지원, 팀 협업 및 커뮤니케이션을 담당했습니다.",
    tags: ["Leadership", "Budget", "Communication", "Teamwork"],
  },
  {
    title: "구름 KDT 프론트엔드 취업 특화 과정",
    role: "2026.07.16 수료 예정",
    desc: "React와 TypeScript 기반의 프론트엔드 개발 역량을 학습하며, 실무 중심 프로젝트와 협업 과정을 경험하고 있습니다.",
    tags: ["KDT", "React", "TypeScript", "Frontend"],
  },
  {
    title: "부산대학교 공학교육혁신센터 캡스톤디자인 경진대회",
    role: "동상 (예선)",
    desc: "캡스톤디자인 프로젝트를 발표하여 부산대학교 공학교육혁신센터 주관 경진대회 예선에서 동상을 수상했습니다. 서비스 기획, 프론트엔드 구현, 발표를 함께 담당했습니다.",
    tags: ["Capstone Design", "Frontend", "Presentation", "Team Project"],
  },
  {
    title: "프론트엔드 프로젝트 구현",
    role: "UX Flow · Frontend",
    desc: "사용자 흐름을 기준으로 화면을 나누고, 컴포넌트 단위로 UI를 구현했습니다.",
    tags: ["React", "TypeScript", "User Flow"],
  },
];

export function Experience() {
  return (
    <section id="experience" className="section experience">
      <span className="eyebrow">Experience</span>
      <h2 className="section-title">협업과 운영 경험을 함께 쌓았습니다.</h2>

      <div className="timeline">
        {experiences.map((item) => (
          <article className="timeline-item" key={item.title}>
            <span className="experience-role">{item.role}</span>
            <h3>{item.title}</h3>
            <p>{item.desc}</p>

            <div className="experience-tags">
              {item.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
