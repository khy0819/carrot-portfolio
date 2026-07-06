import { motion } from "framer-motion";

const metrics = [
  { icon: "📱", value: "47", label: "전체 화면 수" },
  { icon: "🧩", value: "32+", label: "공통 컴포넌트" },
  { icon: "🪝", value: "18", label: "커스텀 Hook" },
  { icon: "🔌", value: "12", label: "API 연동" },
  { icon: "🐛", value: "89", label: "QA 수정 건수" },
  { icon: "💾", value: "700", label: "커밋 수" },
  { icon: "📅", value: "6개월", label: "개발 기간" },
  { icon: "🤖", value: "2개", label: "Android Build" },
];

export function Metrics() {
  return (
    <section className="metrics-section">
      <div className="metrics-inner">
        <motion.span
          className="metrics-eyebrow"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          METRICS
        </motion.span>

        <motion.h2
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.08 }}
        >
          숫자로 보는
          <br />
          Plan.B 개발 여정
        </motion.h2>

        <div className="metrics-grid">
          {metrics.map((item, index) => (
            <motion.article
              className="metric-card"
              key={item.label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ y: -6 }}
            >
              <span className="metric-icon">{item.icon}</span>
              <strong>{item.value}</strong>
              <p>{item.label}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
