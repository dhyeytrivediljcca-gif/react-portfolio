
function Skills({theme}) {
  return (
    <section
      id="skills"
      className={`py-20 px-8 md:px-20 ${theme === "dark" ? "bg-slate-900 text-white" : "bg-slate-50 text-slate-900"}`}
    >
      <div className="max-w-6xl mx-auto">

        <h2 className={`text-4xl font-bold text-center mb-4 ${
  theme === "dark" ? "text-white" : "text-slate-900"
}`}>
          My Skills
        </h2>

        <p className={`text-slate-400 text-center mb-12 ${
  theme === "dark" ? "text-slate-400" : "text-slate-600"
}`}>
          Technologies and tools I work with.
        </p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-5">

          <div className={`p-6 rounded-xl text-center ${
  theme === "dark" ? "bg-slate-800" : "bg-white"
}`}>
            HTML5
          </div>

          <div className={`p-6 rounded-xl text-center ${
  theme === "dark" ? "bg-slate-800" : "bg-white"
}`}>
            CSS3
          </div>

          <div className={`p-6 rounded-xl text-center ${
  theme === "dark" ? "bg-slate-800" : "bg-white"
}`}>
            JavaScript
          </div>

          <div className={`p-6 rounded-xl text-center ${
  theme === "dark" ? "bg-slate-800" : "bg-white"
}`}>
            React
          </div>

          <div className={`p-6 rounded-xl text-center ${
  theme === "dark" ? "bg-slate-800" : "bg-white"
}`}>
            Python
          </div>

    <div
  className={`p-6 rounded-xl text-center border ${
    theme === "dark"
      ? "bg-slate-800 text-white border-slate-700"
      : "bg-white text-slate-900 border-slate-200 shadow-sm"
  }`}
>
  SQL
</div>

          <div className={`p-6 rounded-xl text-center ${
  theme === "dark" ? "bg-slate-800" : "bg-white"
}`} >
            Git & GitHub
          </div>

          <div className={`p-6 rounded-xl text-center ${
  theme === "dark" ? "bg-slate-800" : "bg-white"
}`}>
            Tailwind CSS
          </div>

        </div>

      </div>
    </section>
  );
}

export default Skills;
