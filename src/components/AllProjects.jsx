import React from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ChevronLeft } from 'lucide-react'

import { projects } from '../data/projects'

const AllProjects = () => {
  return (
    <div className="min-h-screen pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="max-w-7xl mx-auto">
        <Link 
          to="/" 
          className="inline-flex items-center gap-2 text-white/40 hover:text-white transition-colors mb-12 group"
        >
          <ChevronLeft size={20} className="group-hover:-translate-x-1 transition-transform" /> BACK TO PORTFOLIO
        </Link>

        <header className="mb-20">
          <span className="text-xs font-black tracking-[0.5em] text-white/30 uppercase mb-4 block">PORTFOLIO ARCHIVE</span>
          <h1 className="text-7xl font-black">ALL PROJECTS</h1>
        </header>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              whileHover={{ y: -10 }}
              className="group relative p-[1px] rounded-[2.5rem] overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-neon-blue/20 via-transparent to-neon-pink/20 group-hover:opacity-100 transition-opacity"></div>
              <Link to={`/project/${project.id}`} className="block h-full">
                <div className="bg-[#050b15] h-full rounded-[2.45rem] overflow-hidden border border-white/5 hover:border-white/20 transition-all">
                  <div className="aspect-[16/10] overflow-hidden relative">
                    <img src={project.image} alt={project.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                    <div className="absolute inset-0 bg-black/40 group-hover:bg-black/10 transition-colors"></div>
                  </div>
                  <div className="p-8">
                    <span className={`text-[10px] font-black tracking-[0.3em] uppercase text-${project.color} mb-3 block opacity-60`}>{project.category}</span>
                    <h3 className="text-2xl font-black group-hover:text-neon-blue transition-colors line-clamp-1">{project.title}</h3>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default AllProjects
