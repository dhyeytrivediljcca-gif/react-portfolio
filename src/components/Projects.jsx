function Projects({ projects, theme }) {
  return (
    <section id="projects" className={`py-20 px-8 ${theme === "dark" ? "bg-slate-950 text-white" : "bg-slate-50 text-slate-900"}`}>
      <h2 className="text-4xl font-bold text-center mb-10">
        My Projects
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {projects.map((project) => (
          <div key={project.id} className={`p-6 rounded-xl border transition ${
  theme === "dark"
    ? "bg-slate-900 border-slate-800"
    : "bg-white border-slate-200 shadow-md"
}`}>
            <h3 className="text-2xl font-bold mb-3">
              {project.title}
            </h3>

            <p className="text-slate-400 mb-4">
              {project.description}
            </p>

            <div className="flex flex-wrap gap-2">
              {project.tech.map((technology) => (
                <span key={technology} className={`px-3 py-1 rounded-full ${
    theme === "dark"
      ? "bg-slate-800 text-blue-400"
      : "bg-blue-100 text-blue-700"
  }`}>
                  {technology}
                </span>
              ))}
            </div>
            <a
  href={project.github}
  target="_blank"
  rel="noopener noreferrer"
  className="inline-block mt-5 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg transition-colors duration-300"
>
  View on GitHub →
</a>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;