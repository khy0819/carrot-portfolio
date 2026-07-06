import { motion } from "framer-motion";

export function Hero() {
  return (
    <section className="hero section">
      <motion.div
        className="hero__content"
        initial={{ opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65 }}
      >
        <span className="hero__badge">
          UX Researcher Intern · Local Business
        </span>

        <h1>
          사용자의
          <br />
          선택 흐름을
          <br />더 단순하게.
        </h1>

        <p>
          Plan.B 프로젝트를 통해 여행 계획 과정에서 사용자가 마주하는 선택과
          상태를 정리하고, 반복 입력을 줄이는 모바일 UX 흐름을 설계했습니다.
        </p>

        <div className="hero__buttons">
          <a className="primary-btn" href="#projects">
            Case Study 보기
          </a>
          <a
            className="secondary-btn"
            href="https://github.com/Keystone-planb/plan-b-client"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>
        </div>
      </motion.div>

      <motion.div
        className="hero-screens"
        initial={{ opacity: 0, y: 28, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.75, delay: 0.12 }}
      >
        <img
          className="screen screen-back left"
          src="/images/planb/search-result.png"
          alt="Plan.B 장소 검색 결과 화면"
        />
        <img
          className="screen screen-main"
          src="/images/planb/home-empty.png"
          alt="Plan.B 홈 Empty State 화면"
        />
        <img
          className="screen screen-back right"
          src="/images/planb/date-picker.png"
          alt="Plan.B 날짜 선택 화면"
        />

        <div className="hero-caption">
          <span>Plan.B Case Study</span>
          <p>Empty State · Search Flow · Date Picker</p>
        </div>
      </motion.div>
    </section>
  );
}
