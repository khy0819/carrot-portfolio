import { motion } from "framer-motion";
import { projects } from "../../data/projects";

export function Projects() {
  return (
    <section id="projects" className="section">
      <span className="eyebrow">Case Studies</span>

      <h2 className="section-title">
        사용자 경험을
        <br />
        화면으로 검증했습니다.
      </h2>

      <p className="section-desc">
        단순히 화면을 구현하는 것에서 끝나지 않고, 사용자가 어떤 상황에서 어떤
        행동을 하는지 고민하며 서비스 흐름을 설계했습니다.
      </p>

      <div className="project-grid">
        {projects.map((project, index) => (
          <motion.article
            className="project-card"
            key={project.title}
            initial={{ opacity: 0, y: 34 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.55, delay: index * 0.08 }}
          >
            <div className="project-thumb">
              <img src={project.image} alt={project.imageAlt} />
            </div>

            <div className="project-body">
              <div className="project-meta">
                <span>{project.role}</span>
              </div>

              <h3>{project.title}</h3>

              <p>{project.description}</p>

              <div className="case-section">
                <h4>Problem</h4>
                <p>
                  사용자가 원하는 정보를 빠르게 찾고, 현재 상태를 쉽게 이해할 수
                  있는 화면 구조가 필요했습니다.
                </p>
              </div>

              <div className="case-section">
                <h4>Approach</h4>

                <ul>
                  {project.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>

              <div className="project-stack">
                {project.stack.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
