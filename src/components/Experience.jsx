import React from 'react'
import { motion } from 'framer-motion'
import { Briefcase } from 'lucide-react'

const experiences = [
  {
    role: 'Lead Product Designer',
    company: 'TechCorp',
    period: '2020 - Present',
    description: 'Leading the design team for core product features, focusing on user-centric design systems.',
    color: 'neon-blue'
  },
  {
    role: 'Senior UI/UX Designer',
    company: 'DesignFlow',
    period: '2016 - 2020',
    description: 'Developed interactive prototypes and defined motion design guidelines for enterprise clients.',
    color: 'neon-pink'
  },
  {
    role: 'Junior Designer',
    company: 'PixelPerfect',
    period: '2014 - 2016',
    description: 'Collaborated on mobile app designs and assisted in building component libraries.',
    color: 'neon-yellow'
  }
]

const Experience = () => {
  return (
    <div className="py-20">
      <motion.div
        initial={{ opacity: 0, x: -30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        className="mb-16"
      >
        <h2 className="text-sm font-bold tracking-[0.3em] text-white/50 mb-4 uppercase">Career Path</h2>
        <h3 className="text-4xl font-bold">Experience</h3>
      </motion.div>

      <div className="space-y-12 relative before:absolute before:inset-y-0 before:left-8 md:before:left-8 before:w-px before:bg-white/10 max-md:before:hidden">
        {experiences.map((exp, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: idx * 0.1 }}
            viewport={{ once: true }}
            className="flex flex-col md:flex-row gap-6 md:gap-12 relative group"
          >
            <div className={`w-12 h-12 md:w-16 md:h-16 rounded-full glass border border-${exp.color}/30 flex items-center justify-center shrink-0 z-10 group-hover:border-${exp.color} transition-colors duration-300`}>
              <Briefcase className={`w-5 h-5 md:w-6 md:h-6 text-${exp.color}`} />
            </div>
            
            <div className="glass p-6 md:p-8 rounded-3xl border border-white/5 hover:border-white/10 transition-colors w-full">
              <span className="text-xs md:text-sm font-bold text-neon-blue tracking-widest">{exp.period}</span>
              <h4 className="text-xl md:text-2xl font-bold mt-2">{exp.role}</h4>
              <p className="text-white/40 font-medium mb-4 text-sm md:text-base">{exp.company}</p>
              <p className="text-white/60 leading-relaxed text-sm md:text-base">{exp.description}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}

export default Experience
