
import "./Contact.css";

function Contact() {
  return (
    <section className="contact-section" id="contact">
      <div className="contact-container">
        <p className="section-label">GET IN TOUCH</p>

        <h2>
          Let's work <span>together.</span>
        </h2>

        <p className="contact-description">
          I'm currently looking for frontend developer internship
          opportunities. If you have an opportunity, a project idea,
          or just want to connect, feel free to reach out!
        </p>

        <div className="contact-details">
          <a href="mailto:your.email@example.com">
            <span className="contact-icon">✉</span>
            grgrajina00@gmail.com
          </a>

          <a
            href="https://www.linkedin.com/in/rajina-gurung-70363632b/"
            target="_blank"
            rel="noreferrer"
          >
            <span className="contact-icon">in</span>
            LinkedIn
          </a>

          <a
            href="https://github.com/0322rajina"
            target="_blank"
            rel="noreferrer"
          >
            <span className="contact-icon">⌘</span>
            GitHub
          </a>
        </div>

        <a
          href="mailto:your.email@example.com"
          className="contact-button"
        >
          Say Hello →
        </a>
      </div>
    </section>
  );
}

export default Contact;
