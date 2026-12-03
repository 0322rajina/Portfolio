import { Code2, Palette, Database, Wrench, Smartphone, GitBranch } from "lucide-react";
import "./Skills.css";

function Skills(){
    const skillGroups = [
        {
            title: "Frontend Development",
            icon: <Code2 size={25} />,
            skills: ["HTML", "CSS", "JavaScript", "React"]
        },
        {
            title: "UI/UX Design",
            icon: <Palette size={25} />,
            skills: ["Figma", "Wireframing", "Prototyping"]
        },
        {
            title:"Backend & Database",
            icon:<Database size={25} />,
            skills: ["Node.js", "Express", "MongoDB", "SQL Server"]
        },
        {
            title: "Testing & API Integration",
            icon: <Wrench size={25} />,
            skills: ["Manual Testing", "Postman", "REST API", "Bug Reporting"]
        },
        {
      title: "Responsive Development",
      icon: <Smartphone size={25} />,
      skills: ["Flexbox", "CSS Grid", "Media Queries", "Mobile-first Design"]
    },
    {
      title: "Development Tools",
      icon: <GitBranch size={25} />,
      skills: ["Git", "GitHub", "VS Code", "Visual Studio"]
    }
    ];

    return (
        <section className="skills section" id="skills">
            <div className="section-heading">
                <span className="section-tag">MY EXPERTISE</span>
                <h2>Technical <span>Skills</span></h2>
                <p>Technologies and tools I use to bring ideas to life.</p>
            </div>

            <div className="skills-container">
                {skillGroups.map((group, index)=>(
                    <div className="skill-card" key={index}>
                        <div className="skill-icon">
                            {group.icon}
                        </div>
                        <h3>{group.title}</h3>

                        <div className="skill-tags">
                            {group.skills.map((skill)=>(
                                <span key={skill}>{skill}</span>
                            ))}
                        </div>
                    </div>
                ))}

            </div>
        </section>
    );
}
export default Skills;