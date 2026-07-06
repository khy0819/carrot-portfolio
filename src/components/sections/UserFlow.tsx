import { motion } from "framer-motion";

const flow = [
  { title: "홈 화면", desc: "현재 일정 상태 확인" },
  { title: "일정 추가", desc: "새 여행 생성 시작" },
  { title: "일정 이름 입력", desc: "여행 목적 정의" },
  { title: "날짜 추가", desc: "출발일과 도착일 선택" },
  { title: "장소 검색", desc: "지도 기반 장소 탐색" },
  { title: "장소 선택", desc: "검색 결과에서 장소 저장" },
  { title: "완료", desc: "여행 일정 생성 완료" },
];

export function UserFlow() {
  return (
    <section className="section user-flow">
      <span className="eyebrow">UX Flow</span>
      <h2 className="section-title">
        여행 계획의 흐름을
        <br />
        7단계로 단순화했습니다.
      </h2>
      <p className="section-desc">
        홈 화면에서 일정 생성 완료까지, 사용자가 길을 잃지 않도록 다음 행동이 자연스럽게 이어지는 구조로 정리했습니다.
      </p>

      <div className="journey-line">
        {flow.map((item, index) => (
          <motion.article
            className="journey-card"
            key={item.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.06 }}
          >
            <span>{String(index + 1).padStart(2, "0")}</span>
            <h3>{item.title}</h3>
            <p>{item.desc}</p>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
