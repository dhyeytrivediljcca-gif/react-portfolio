function Contact({theme}) {
  return (
    <section
      id="contact"
      className={`py-20 px-8 md:px-20 ${
  theme === "dark"
    ? "bg-slate-900 text-white"
    : "bg-slate-100 text-slate-900"
}`}
    >
      <div className="max-w-3xl mx-auto text-center">

        <h2 className="text-4xl font-bold mb-4">
          Get In Touch
        </h2>

        <p className={`mb-8 ${
  theme === "dark"
    ? "text-slate-400"
    : "text-slate-600"
}`}>
          Have a project idea or collaboration opportunity?
          Feel free to connect with me.
        </p>

        <a
          href="mailto:dhyeytrivedi.ljcca@gmail.com"
          className="inline-block bg-blue-600 hover:bg-blue-700 px-8 py-3 rounded-lg font-semibold transition"
        >
          Contact Me
        </a>

      </div>
    </section>
  );
}

export default Contact;