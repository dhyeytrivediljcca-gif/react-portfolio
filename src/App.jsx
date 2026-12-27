import { useState } from "react";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

import projects from "./data/project";

function App() {
  const [theme, setTheme] = useState("dark");

  return (
    <div
  className={
    theme === "dark"
      ? "bg-slate-950 text-white min-h-screen"
      : "bg-slate-50 text-slate-900 min-h-screen"
  }
>
      <Navbar theme={theme} setTheme={setTheme} />
      <Hero theme={theme} />
      <Skills theme={theme} />
      <Projects projects={projects} theme={theme} />
      <Contact theme={theme} />
      <Footer theme={theme}  />
    </div>
  );
}

export default App;