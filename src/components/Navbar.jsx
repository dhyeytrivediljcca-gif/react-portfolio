
import { useState } from "react";

function Navbar({ theme, setTheme }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav
      className={`px-8 py-5 ${
        theme === "dark"
          ? "bg-slate-900 text-white"
          : "bg-white text-slate-900 border-b"
      }`}
    >
      <div className="flex justify-between items-center">

        {/* Logo */}
        <h1 className="text-2xl font-bold">
          Dhyey.
        </h1>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-6">

         <a href="#home" className="hover:text-blue-500 transition-colors duration-300">Home</a>
          <a href="#skills" className="hover:text-blue-500 transition-colors duration-300">Skills</a>
        <a href="#projects" className="hover:text-blue-500 transition-colors duration-300">Projects</a>
        <a href="#contact" className="hover:text-blue-500 transition-colors duration-300">Contact</a>

          <button
            onClick={() =>
              setTheme(theme === "dark" ? "light" : "dark")
            }
            className="bg-blue-600 text-white px-4 py-2 rounded-lg"
          >
            {theme === "dark" ? "☀️ Light Mode" : "🌙 Dark Mode"}
          </button>

        </div>

        {/* Mobile Buttons */}
        <div className="flex items-center gap-3 md:hidden">

          <button
            onClick={() =>
              setTheme(theme === "dark" ? "light" : "dark")
            }
            className={`h-16 w-16 flex items-center justify-center rounded-xl text-2xl ${
  theme === "dark"
    ? "bg-slate-800 text-white"
    : "bg-slate-200 text-slate-900"
}`}
          >
            {theme === "dark" ? "☀️" : "🌙"}
          </button>

          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
           className={`h-16 w-16 flex items-center justify-center rounded-xl text-2xl ${
  theme === "dark"
    ? "bg-slate-800 text-white"
    : "bg-slate-200 text-slate-900"
}`}
            aria-label="Toggle navigation menu"
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? "✕" : "☰"}
          </button>

        </div>

      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="flex flex-col gap-5 mt-6 md:hidden">

          <a href="#home" onClick={() => setIsMenuOpen(false)}>
            Home
          </a>

          <a href="#skills" onClick={() => setIsMenuOpen(false)}>
            Skills
          </a>

          <a href="#projects" onClick={() => setIsMenuOpen(false)}>
            Projects
          </a>

          <a href="#contact" onClick={() => setIsMenuOpen(false)}>
            Contact
          </a>

        </div>
      )}

    </nav>
  );
}

export default Navbar;