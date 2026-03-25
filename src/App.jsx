import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Skills from './components/Skills'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Connection from './components/Connection'
import ProfilePage from './components/ProfilePage'
import DetailsPage from './components/DetailsPage'
import ProjectDetails from './components/ProjectDetails'
import AllProjects from './components/AllProjects'

const Home = () => (
  <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-32 py-20">
    <section id="about">
      <Hero />
    </section>

    <section id="skills">
      <Skills />
    </section>

    <section id="experience">
      <Experience />
    </section>

    <section id="projects">
      <Projects />
    </section>

    <section id="connection">
      <Connection />
    </section>
  </main>
)

function App() {
  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Background Grid */}
      <div className="fixed inset-0 grid-bg pointer-events-none opacity-20"></div>

      {/* Glow Effects */}
      <div className="fixed top-[-10%] left-[-10%] w-[40%] h-[40%] bg-neon-blue/20 blur-[120px] rounded-full pointer-events-none"></div>
      <div className="fixed bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-neon-pink/20 blur-[120px] rounded-full pointer-events-none"></div>

      <div className="relative z-10">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/details" element={<DetailsPage />} />
          <Route path="/projects" element={<AllProjects />} />
          <Route path="/project/:id" element={<ProjectDetails />} />
        </Routes>

        <footer className="py-10 text-center text-white/50 text-sm border-t border-white/5">
          <p>© {new Date().getFullYear()} Vembarasan. All rights reserved.</p>
        </footer>
      </div>
    </div>
  )
}

export default App
