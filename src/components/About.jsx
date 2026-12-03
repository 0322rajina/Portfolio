import { Code2, Palette, Lightbulb } from "lucide-react";
import "./About.css";

function About(){
    return(
        <section className="about section" id="about">
            <div className="section-heading">
                <span className="section-tag">GET TO KNOW ME</span>
                <h2>About <span>Me</span></h2>
                <p>A little introduction about whom I am and what I do.</p>
            </div>
            <div className="about-container">
                <div className="about-text">
                    <h3>Turning into
                        <span>meaningful digital experiences</span>
                    </h3>

                    <p>
                        Hi! I am Rajina Gurung, an Information Technology student with a passion for creating engaging web experiences. I specialize in frontend development, Quality Assurance,UI/UX design and enjoy bringing ideas to life through code.
                    </p>

                    <p>I enjoy creating responsive and user-friendly websites
                      using HTML, CSS, JavaScript and React. I love learning
                      new technologies, solving problems and turning creative
                      ideas into functional web applications.</p>

                    <p>
                      Currently, I'm looking for an opportunity to grow as a
                      developer, gain real-world experience and contribute
                      to a development team.
                    </p>
                </div>

                <div className="about-cards">
                    <div className="about-card">
                        <Code2 size={28} />
                        <h4>Frontend Development</h4>
                        <p>Building responsive and interactive web experiences.</p>
                    </div>
                    <div className="about-card">
                        <Palette size={28} />
                        <h4>UI/UX Design</h4>
                        <p>Creating intuitive and visually appealing user interfaces.</p>
                    </div>
                    <div className="about-card">
                        <Palette size={28} />
                        <h4>Quality Assurance</h4>
                        <p>Ensuring high-quality software through rigorous testing and evaluation.</p>
                    </div>
                    <div className="about-card">
                        <Palette size={28} />
                        <h4>Problem Solving</h4>
                        <p>Identifying and resolving issues to improve user experience.</p>
                    </div>
                    <div className="about-card">
                        <Code2 size={28} />
                        <h4>Continuous Learning</h4>
                        <p>Staying updated with the latest technologies and best practices.</p>
                    </div>
                </div>
            </div>
        </section>
    )
}
export default About;