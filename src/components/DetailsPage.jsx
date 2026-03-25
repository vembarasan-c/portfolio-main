import React from 'react'
import { motion } from 'framer-motion'
import { Code, Server, Database, ExternalLink } from 'lucide-react'

const DetailsPage = () => {
  const skills = [
    { name: 'Java Spring Boot', icon: Server, color: 'neon-blue' },
    { name: 'React Development', icon: Code, color: 'neon-pink' },
    { name: 'MySQL / SQL', icon: Database, color: 'neon-yellow' },
  ]

  return (
    <div className="min-h-screen pt-32 pb-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-20"
        >
          <h1 className="text-6xl font-black mb-6 bg-clip-text text-transparent bg-gradient-to-r from-neon-blue via-white to-neon-pink">Technical Specialization</h1>
          <p className="text-white/40 text-xl max-w-2xl mx-auto leading-relaxed">
            Architecting robust backends and interactive frontends with modern technology stacks.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {skills.map((skill, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.1 }}
              className="relative p-[2px] rounded-3xl overflow-hidden group"
            >
              <div className="absolute inset-[-500px] bg-[conic-gradient(from_0deg,#00d2ff,#f000ff,#ffea00,#9d50bb,#00d2ff)] animate-border-run opacity-20 group-hover:opacity-60 transition-opacity"></div>
              <div className="bg-[#050b15] p-10 rounded-[1.4rem] relative z-10 h-full border border-white/5">
                <skill.icon className={`w-12 h-12 mb-6 text-${skill.color}`} />
                <h3 className="text-2xl font-bold mb-4">{skill.name}</h3>
                <p className="text-white/50 leading-relaxed">
                  Building high-performance applications with enterprise-grade standards and scalable architecture.
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div 
           initial={{ opacity: 0, y: 40 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ delay: 0.5 }}
           className="mt-20 p-12 glass rounded-[3rem] border border-white/10 relative overflow-hidden group"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-neon-blue/5 to-neon-pink/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-10">
             <div className="space-y-4">
                <h3 className="text-3xl font-bold">Interested in collaborating?</h3>
                <p className="text-white/40 text-lg">Let's build something extraordinary together.</p>
             </div>
             <div className="flex gap-4">
                <button className="px-8 py-4 bg-white text-black font-bold rounded-full hover:scale-105 transition-transform">Start a Project</button>
                <button className="px-8 py-4 bg-white/5 border border-white/10 font-bold rounded-full hover:bg-white/10 transition-colors">View GitHub</button>
             </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default DetailsPage
