import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ExternalLink, Code, ChevronLeft, ChevronRight, Play } from 'lucide-react'
import { Link } from 'react-router-dom'

const projects = [
  {
    id: 1,
    title: 'E-Commerce Platform Redesign',
    category: 'Modernizing the shopping experience with seamless UX.',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=1200',
    mockup: 'laptop-phone',
    tech: ['React', 'Node.js', 'Framer'],
    color: 'neon-blue',
    links: { github: '#', live: '#' }
  },
  {
    id: 2,
    title: 'Cyber Security Dashboard',
    category: 'Real-time threat detection and network analysis.',
    image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=1200',
    mockup: 'laptop',
    tech: ['Java', 'Spring Boot', 'SQL'],
    color: 'neon-pink',
    links: { github: '#', live: '#' }
  },
  {
    id: 3,
    title: 'AI Portfolio Assistant',
    category: 'Intelligent chatbot for client interaction and lead generation.',
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=1200',
    mockup: 'phone',
    tech: ['Python', 'OpenAI', 'React'],
    color: 'neon-yellow',
    links: { github: '#', live: '#' }
  },
  {
    id: 4,
    title: 'Fintech Mobile App',
    category: 'Secure and intuitive banking experience.',
    image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&q=80&w=1200',
    mockup: 'phone',
    tech: ['React Native', 'Firebase'],
    color: 'neon-purple',
    links: { github: '#', live: '#' }
  },
  {
    id: 5,
    title: 'Supply Chain Tracker',
    category: 'Blockchain-based logistics management system.',
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=1200',
    mockup: 'laptop',
    tech: ['Solidity', 'Web3', 'Node'],
    color: 'neon-green',
    links: { github: '#', live: '#' }
  },
  {
    id: 6,
    title: 'Creative Studio Platform',
    category: 'Collaboration tool for designers and art directors.',
    image: 'https://images.unsplash.com/photo-1542744094-24638eff58bb?auto=format&fit=crop&q=80&w=1200',
    mockup: 'laptop-phone',
    tech: ['Next.js', 'Tailwind', 'Supabase'],
    color: 'neon-blue',
    links: { github: '#', live: '#' }
  }
]

const Projects = () => {
  const [currentIndex, setCurrentIndex] = useState(0)

  const nextProject = () => {
    setCurrentIndex((prev) => (prev + 1) % projects.length)
  }

  const prevProject = () => {
    setCurrentIndex((prev) => (prev - 1 + projects.length) % projects.length)
  }

  return (
    <div id="projects" className="py-20 flex flex-col items-center overflow-hidden">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="w-full max-w-7xl flex justify-between items-end mb-16 px-4"
      >
        <div>
          <h2 className="text-sm font-bold tracking-[0.4em] text-white/50 mb-4 uppercase">Selected Portfolio</h2>
          <h3 className="text-5xl font-black">MY PROJECTS</h3>
        </div>
        <Link 
          to="/projects" 
          className="text-sm font-bold tracking-[0.2em] text-white/40 hover:text-neon-blue transition-all flex items-center gap-2 group"
        >
          VIEW ALL WORK <span className="group-hover:translate-x-1 transition-transform">→</span>
        </Link>
      </motion.div>

      <div className="relative w-full max-w-[1400px] min-h-[600px] flex items-center justify-center">
        {/* Carousel Container */}
        <div className="relative w-full flex items-center justify-center gap-4 sm:gap-8 py-10">
          <AnimatePresence mode="popLayout">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 100, scale: 0.9, rotateY: 10 }}
              animate={{ opacity: 1, x: 0, scale: 1, rotateY: 0 }}
              exit={{ opacity: 0, x: -100, scale: 0.95, rotateY: -10 }}
              transition={{ 
                type: "spring",
                stiffness: 260,
                damping: 20,
                opacity: { duration: 0.2 }
              }}
              className="relative w-full max-w-4xl p-[1px] rounded-[3rem] overflow-hidden group shadow-[0_0_50px_rgba(0,0,0,0.5)] bg-gradient-to-br from-neon-blue/20 via-transparent to-neon-pink/20"
            >
              {/* Card Main Glow */}
              <div className="absolute inset-[-500px] bg-[conic-gradient(from_0deg,#00d2ff,#f000ff,#ffea00,#9d50bb,#00d2ff)] animate-border-run opacity-20 group-hover:opacity-40 transition-opacity"></div>
              
              <div className="bg-[#050b15] p-6 sm:p-12 rounded-[2.95rem] relative z-10 grid md:grid-cols-2 gap-8 md:gap-12 items-center min-h-[450px]">
                {/* Left Side: Mockups */}
                <div className="relative h-full flex items-center justify-center min-h-[300px]">
                  <div className="absolute top-4 left-4 z-20">
                    <div className="w-10 h-10 rounded-full glass flex items-center justify-center border border-white/10 hover:border-white/40 transition-all">
                      <Play size={16} className="text-white fill-white ml-1" />
                    </div>
                  </div>
                  
                  {/* Laptop Mockup Placeholder */}
                  <motion.div 
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.2 }}
                    className="relative w-full aspect-video glass rounded-xl border border-white/10 overflow-hidden shadow-2xl z-10"
                  >
                    <img src={projects[currentIndex].image} alt="Laptop Mockup" className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-tr from-black/40 via-transparent to-transparent"></div>
                  </motion.div>
                  
                  {/* Phone Mockup Placeholder */}
                  {(projects[currentIndex].mockup.includes('phone')) && (
                    <motion.div 
                      initial={{ x: 50, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ delay: 0.4 }}
                      className="absolute bottom-[-20px] right-[-20px] w-[35%] aspect-[9/19] glass rounded-[2.5rem] border-4 border-[#1a1a1a] overflow-hidden shadow-2xl z-20 ring-1 ring-white/10"
                    >
                      <img src={projects[currentIndex].image} alt="Phone Mockup" className="w-full h-full object-cover" />
                    </motion.div>
                  )}
                </div>

                {/* Right Side: Info */}
                <div className="space-y-8">
                  <h4 className="text-2xl md:text-3xl font-black leading-tight group-hover:text-neon-blue transition-colors">{projects[currentIndex].title}</h4>
                  
                  {/* Tech Stack Icons */}
                  <div className="flex gap-4">
                    {projects[currentIndex].tech.map((t, i) => (
                      <div key={i} className="w-12 h-12 glass rounded-xl flex items-center justify-center border border-white/5 hover:border-white/20 transition-all hover:scale-110" title={t}>
                        <Code size={20} className={`text-${projects[currentIndex].color}`} />
                      </div>
                    ))}
                  </div>

                  <p className="text-white/50 text-lg leading-relaxed">{projects[currentIndex].category}</p>

                  <div className="flex items-center gap-6 pt-4">
                    <Link 
                      to={`/project/${projects[currentIndex].id}`}
                      className="px-8 py-4 bg-gradient-to-r from-neon-blue/20 to-neon-pink/20 glass rounded-full font-black tracking-widest text-xs uppercase flex items-center gap-3 border border-white/10 hover:border-white/40 transition-all group/btn"
                    >
                      VIEW PROJECT <ChevronRight size={16} className="group-hover/btn:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Carousel Controls */}
        <button 
          onClick={prevProject} 
          className="absolute left-10 p-4 glass rounded-full border border-white/5 hover:border-white/40 hover:scale-110 transition-all z-30"
        >
          <ChevronLeft size={24} />
        </button>
        <button 
          onClick={nextProject} 
          className="absolute right-10 p-4 glass rounded-full border border-white/5 hover:border-white/40 hover:scale-110 transition-all z-30"
        >
          <ChevronRight size={24} />
        </button>

        {/* Pagination Dots */}
        <div className="absolute bottom-4 flex gap-4">
          {projects.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              className={`h-1.5 transition-all duration-500 rounded-full ${currentIndex === idx ? 'w-12 bg-neon-blue shadow-[0_0_10px_#00d2ff]' : 'w-6 bg-white/20'}`}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

export default Projects
