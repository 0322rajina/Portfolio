
import "./Education.css";

function Education() {
  const education = [
    {
      year: "2024 - 2027",
      title: "Bachelor's in Information Technology",
      institution: "Techspire College",
      description:
        "Studying software development, web technologies, database systems and computer science."
    },
    {
      year: "Completed",
      title: "+2 Science",
      institution: "S.S. College",
      description:
        "Completed higher secondary education with a Science background."
    }
  ];

  const certificates = [
    "React.js Development",
    "Quality Assurance",
    "Intermediate Java",
    "Training in Full Stack (MERN) Development",
    "Internet of Things (IoT)"
  ];

  return (
    <section className="education section" id="education">

      <div className="section-heading">
        <span className="section-tag">MY BACKGROUND</span>
        <h2>Education & <span>Certifications</span></h2>
        <p>My academic journey and professional learning.</p>
      </div>

      <div className="education-container">

        <div className="education-column">
          <h3>Education</h3>

          {education.map((item, index) => (
            <div className="education-item" key={index}>
              <span className="education-year">{item.year}</span>
              <h4>{item.title}</h4>
              <h5>{item.institution}</h5>
              <p>{item.description}</p>
            </div>
          ))}
        </div>

        <div className="certificate-column">
          <h3>Certifications</h3>

          <div className="certificate-list">
            {certificates.map((certificate, index) => (
              <div className="certificate-card" key={index}>
                <span className="certificate-number">
                  0{index + 1}
                </span>
                <h4>{certificate}</h4>
                <span className="certificate-label">
                  Certificate
                </span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}

export default Education;
