export function Contact() {
  return (
    <section id="contact" className="section contact">
      <div className="contact-copy">
        <span className="eyebrow">Contact</span>

        <h2 className="section-title">
          사용자의 일상을
          <br />
          더 편리하게 만드는 경험을
          <br />
          함께 만들고 싶습니다.
        </h2>

        <p className="section-desc">
          구현 과정에서 마주한 사용자의 흐름과 맥락을 바탕으로,
          서비스 안에서 발생하는 불편을 발견하고
          더 나은 경험으로 연결하는 일에 기여하고 싶습니다.
        </p>
      </div>

      <div className="contact-card">
        <strong>Let’s connect</strong>
        <p>UX Researcher Intern · Local Business</p>

        <div className="contact-links">
          <a href="mailto:hyeeun.dev@gmail.com">Email</a>
          <a
            href="https://github.com/Keystone-planb/plan-b-client"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>
        </div>
      </div>
    </section>
  );
}
