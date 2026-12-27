import { useState } from "react";
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import GitHub from "./components/GitHub";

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

      <Routes>
        <Route
          path="/"
          element={
            <>
              <Hero theme={theme} />
              <Skills theme={theme} />
            </>
          }
        />

        <Route
          path="/projects"
          element={<Projects projects={projects} theme={theme} />}
        />

        <Route
          path="/contact"
          element={<Contact theme={theme} />}
        />
        <Route
  path="/github"
  element={<GitHub theme={theme} />}
/>
      </Routes>

      <Footer theme={theme} />
    </div>
  );
}

export default App;