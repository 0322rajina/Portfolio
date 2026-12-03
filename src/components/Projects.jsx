
// import "./Project.css";

// function Projects() {
//   const projects = [
//     {
//       id: "01",
//       title: "CodeNest",
//       category: "Web Application",
//       description:
//         "An interactive programming learning platform where students can explore tutorials, complete quizzes and track their learning progress.",
//       technologies: ["ASP.NET", "C#", "SQL Server", "Bootstrap"],
//       symbol: "</>",
//       style: "codenest",
//     },
//     {
//       id: "02",
//       title: "TIA Website Redesign",
//       category: "UI/UX Design",
//       description:
//         "A redesign of the Tribhuvan International Airport website focused on better navigation, flight information and user experience.",
//       technologies: ["Figma", "Wireframing", "UI Design", "Prototyping"],
//       symbol: "✈",
//       style: "tia",
//     },
//     {
//       id: "03",
//       title: "Smart Laundry System",
//       category: "Java Application",
//       description:
//         "A concurrent laundry simulation managing customers, washers and dryers using multithreading and synchronization.",
//       technologies: ["Java", "Swing", "Concurrency", "ReentrantLock"],
//       symbol: "⌘",
//       style: "laundry",
//     },
//   ];

//   return (
//     <section className="projects section" id="projects">

//       <div className="section-heading">
//         <span className="section-tag">MY RECENT WORK</span>
//         <h2>Featured <span>Projects</span></h2>
//         <p>Some projects I've worked on during my learning journey.</p>
//       </div>

//       <div className="projects-container">

//         {projects.map((project) => (
//           <div className="project-card" key={project.id}>

//             <div className={`project-visual ${project.style}`}>
//               <span className="project-number">
//                 {project.id}
//               </span>

//               <div className="project-visual-icon">
//                 {project.symbol}
//               </div>

//               <span className="project-visual-title">
//                 {project.title}
//               </span>
//             </div>

//             <div className="project-content">

//               <span className="project-category">
//                 {project.category}
//               </span>

//               <h3>{project.title}</h3>

//               <p>{project.description}</p>

//               <div className="project-tags">
//                 {project.technologies.map((tech) => (
//                   <span key={tech}>{tech}</span>
//                 ))}
//               </div>

//               <div className="project-links">
//                 <span>GitHub link coming soon</span>
//                 <span>Live demo coming soon</span>
//               </div>

//             </div>
//           </div>
//         ))}

//       </div>
//     </section>
//   );
// }

// export default Projects;


import {
  ExternalLink,
  GraduationCap,
  Plane,
  WashingMachine
} from "lucide-react";
import {FaGithub} from "react-icons/fa";
import "./Project.css";

function Projects() {
  const projects = [
    {
      id: 1,
      title: "CodeNest",
      category: "Web Application",
      description:
        "An interactive programming learning platform where students can explore tutorials, complete quizzes, track their progress and access guided learning paths.",
      technologies: ["ASP.NET", "C#", "SQL Server", "Bootstrap"],
      icon: <GraduationCap size={48} />,
      style: "codenest",
    },
    {
      id: 2,
      title: "TIA Website Redesign",
      category: "UI/UX Design",
      description:
        "A redesign of the Tribhuvan International Airport website focused on improving navigation, flight information accessibility and overall user experience.",
      technologies: ["Figma", "Wireframing", "UI Design", "Prototyping"],
      icon: <Plane size={48} />,
      style: "tia",
    },
    {
      id: 3,
      title: "Smart Laundry System",
      category: "Java Application",
      description:
        "A concurrent laundry simulation that manages customer arrivals, washing machines, dryers and shared resources using multithreading and synchronization.",
      technologies: ["Java", "Swing", "Concurrency", "ReentrantLock"],
      icon: <WashingMachine size={48} />,
      style: "laundry",
    },
  ];

  return (
    <section className="projects section" id="projects">
      <div className="section-heading">
        <span className="section-tag">MY RECENT WORK</span>
        <h2>Featured <span>Projects</span></h2>
        <p>Some projects I've worked on during my learning journey.</p>
      </div>

      <div className="projects-container">
        {projects.map((project) => (
          <div className="project-card" key={project.id}>

            <div className={`project-visual ${project.style}`}>
              <span className="project-number">
                0{project.id}
              </span>

              <div className="project-visual-icon">
                {project.icon}
              </div>

              <span className="project-visual-title">
                {project.title}
              </span>
            </div>

            <div className="project-content">
              <span className="project-category">
                {project.category}
              </span>

              <h3>{project.title}</h3>

              <p>{project.description}</p>

              <div className="project-tags">
                {project.technologies.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>

              <div className="project-links">
                <span className="project-link-placeholder">
                  <FaGithub />
                  GitHub link to be added
                </span>

                <span className="project-link-placeholder">
                  <ExternalLink size={17} />
                  Live demo to be added
                </span>
              </div>
            </div>

          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;
