import React from 'react'
import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ChevronLeft, ExternalLink, Globe, Cpu, Award, Code } from 'lucide-react'

import { projects } from '../data/projects'

const ProjectDetails = () => {
  const { id } = useParams()
  const project = projects.find(p => p.id === parseInt(id)) || projects[0]

  return (
    <div className="min-h-screen pt-32 pb-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto text-white">
        <Link 
          to="/#projects" 
          className="inline-flex items-center gap-2 text-white/40 hover:text-white transition-colors mb-12 group"
        >
          <ChevronLeft size={20} className="group-hover:-translate-x-1 transition-transform" /> BACK TO PORTFOLIO
        </Link>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-12"
          >
            <div>
              <span className={`text-xs font-black tracking-[0.4em] text-${project.color} uppercase mb-4 block`}>SELECTED PROJECT</span>
              <h1 className="text-6xl font-black leading-tight mb-8">{project.title}</h1>
              <p className="text-white/60 text-xl leading-relaxed max-w-xl">{project.category}</p>
            </div>

            <div className="space-y-6">
              <h3 className="text-sm font-bold tracking-[0.2em] text-white/20 uppercase">Core Technology</h3>
              <div className="flex flex-wrap gap-3">
                {project.tech.map((t, i) => (
                  <span key={i} className="px-6 py-3 glass rounded-full text-sm font-bold border border-white/5">{t}</span>
                ))}
              </div>
            </div>

            <div className="pt-8 flex gap-6">
              <a href={project.links.live} className="px-10 py-5 bg-white text-black rounded-full font-black tracking-widest text-xs uppercase flex items-center gap-3 hover:scale-105 transition-all">
                LAUNCH PROJECT <ExternalLink size={16} />
              </a>
              <a href={project.links.github} className="px-10 py-5 glass rounded-full font-black tracking-widest text-xs uppercase flex items-center gap-3 border border-white/10 hover:border-white/30 transition-all">
                GITHUB REPO <Code size={16} />
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="relative p-[1px] rounded-[3rem] overflow-hidden group shadow-[0_0_100px_rgba(0,0,0,0.5)]"
          >
            <div className="absolute inset-[-500px] bg-[conic-gradient(from_0deg,#00d2ff,#f000ff,#ffea00,#9d50bb,#00d2ff)] animate-border-run opacity-30"></div>
            <div className="bg-[#050b15] rounded-[2.95rem] overflow-hidden relative z-10">
              <img src={project.image} alt={project.title} className="w-full aspect-[4/5] object-cover" />
            </div>
          </motion.div>
        </div>

        <div className="mt-32 space-y-20">
          <div>
            <h2 className="text-4xl font-black italic tracking-tight mb-12">Project Overview</h2>
            <div className="grid md:grid-cols-3 gap-12">
              <div className="space-y-4">
                <div className="w-12 h-12 glass rounded-2xl flex items-center justify-center border border-white/5 shadow-xl">
                  <Globe size={20} className="text-neon-blue" />
                </div>
                <h4 className="text-xl font-bold uppercase tracking-widest text-white/60">Challenge</h4>
                <p className="text-white/40 leading-relaxed font-bold tracking-wide italic">{project.challenge}</p>
              </div>
              <div className="space-y-4">
                <div className="w-12 h-12 glass rounded-2xl flex items-center justify-center border border-white/5 shadow-xl">
                  <Cpu size={20} className="text-neon-pink" />
                </div>
                <h4 className="text-xl font-bold uppercase tracking-widest text-white/60">Solution</h4>
                <p className="text-white/40 leading-relaxed font-bold tracking-wide italic">{project.solution}</p>
              </div>
              <div className="space-y-4">
                <div className="w-12 h-12 glass rounded-2xl flex items-center justify-center border border-white/5 shadow-xl">
                  <Award size={20} className="text-neon-yellow" />
                </div>
                <h4 className="text-xl font-bold uppercase tracking-widest text-white/60">Impact</h4>
                <p className="text-white/40 leading-relaxed font-bold tracking-wide italic">{project.impact}</p>
              </div>
            </div>
          </div>

          {project.features && (
            <div className="space-y-12">
              <h2 className="text-4xl font-black italic tracking-tight">Key Features & Implementation</h2>
              <div className="grid md:grid-cols-2 gap-8">
                {project.features.map((feature, fIdx) => (
                  <motion.div
                    key={fIdx}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: fIdx * 0.1 }}
                    className="p-8 glass rounded-[2rem] border border-white/5 hover:border-white/10 transition-all group/feat"
                  >
                    <div className="flex gap-4">
                      <div className="w-2 h-2 rounded-full bg-white/20 mt-2 shrink-0 group-hover/feat:bg-neon-blue transition-colors shadow-[0_0_10px_rgba(255,255,255,0.3)]"></div>
                      <p className="text-white/60 group-hover/feat:text-white leading-relaxed font-bold tracking-wide transition-colors">
                        {feature}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default ProjectDetails
