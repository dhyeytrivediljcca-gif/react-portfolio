
function Hero({theme}) {
  return (

    <section
      id="home"
     className={`min-h-[85vh] ${
  theme === "dark"
    ? "bg-slate-950 text-white"
    : "bg-slate-50 text-slate-900"
} flex items-center px-8 md:px-20`}
    >

   
      <div className="max-w-3xl">

        <p className="text-blue-400 font-semibold mb-4">
          Hello, I'm
        </p>

        <h1 className={`text-5xl md:text-7xl font-bold mb-6 ${
  theme === "dark" ? "text-white" : "text-slate-900"
}`}>
          Dhyey Trivedi
        </h1>

        <h2 className={`text-2xl md:text-3xl mb-6 ${
  theme === "dark" ? "text-slate-300" : "text-slate-700"
}`}>
          Aspiring AI Engineer & Full Stack Developer
        </h2>

        <p className={`text-slate-400 text-lg leading-relaxed mb-8 ${
  theme === "dark" ? "text-slate-400" : "text-slate-600"
}`}>
          I am a Computer Applications student passionate about
          building modern web applications and exploring
          Artificial Intelligence.
        </p>

        <div className="flex flex-wrap gap-4">

          <a
            href="#projects"
            className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-lg font-semibold"
          >
            View Projects
          </a>

         <a
  href="#contact"
  className={`px-6 py-3 rounded-lg font-semibold border transition-all duration-300 ${
    theme === "dark"
      ? "bg-slate-800 text-white border-slate-600 hover:bg-slate-700"
      : "bg-white text-slate-900 border-slate-300 hover:bg-slate-200"
  }`}
>
  Contact Me
</a>
        </div>

      </div>
    </section>
  );
}

export default Hero;
