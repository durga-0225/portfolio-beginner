import "./Projects.css";

function Projects() {

  const projects = [
    {
      title: "Portfolio Website",
      description: "A personal portfolio website built using React."
    },
    
    {
      title: "Weather App",
      description: "A weather application using Weather API."
    }
  ];

  return (
    <section className="projects" id="projects">

      <h2>My Projects</h2>

      <div className="project-container">

        {projects.map((project, index) => (
          <div className="project-box" key={index}>
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <button>View Project</button>
          </div>
        ))}

      </div>

    </section>
  );
}

export default Projects;