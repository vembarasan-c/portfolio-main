import React from 'react'
import { motion } from 'framer-motion'
import { 
  Globe, Palette, Code2, Layers, Database, Cpu, 
  Monitor, Terminal, Smartphone, Database as DBIcon, Server, Shield,
  Laptop, Activity, Box, Layout, Hash, Code
} from 'lucide-react'
import { 
  ReactIcon, TailwindIcon, NextJsIcon, JavaIcon, SpringIcon, 
  GithubIcon, FigmaIcon, HtmlIcon, CssIcon, JsIcon, BootstrapIcon, MySqlIcon,
  ReduxIcon, PostgresIcon, VSCodeIcon, MssqlIcon, IntelliJIcon
} from './BrandIcons'

const coreCompetencies = [
  { name: 'Frontend Dev', icon: Globe },
  { name: 'Backend / API', icon: Database },
  { name: 'Cloud Computing', icon: Cpu },
  { name: 'DSA', icon: Hash },
  { name: 'System Design', icon: Layers },
  { name: 'React / Next.js', icon: Code2 },
]

const skillsData = [
  {
    category: "Frontend Development",
    items: [
      { name: 'HTML5', icon: HtmlIcon },
      { name: 'CSS3', icon: CssIcon },
      { name: 'JavaScript', icon: JsIcon },
      { name: 'React', icon: ReactIcon },
      { name: 'Next JS', icon: NextJsIcon },
      { name: 'Redux', icon: ReduxIcon },
      { name: 'Tailwind', icon: TailwindIcon },
      { name: 'Bootstrap', icon: BootstrapIcon },
    ]
  },
  {
    category: "Backend & Database",
    items: [
      { name: 'Java', icon: JavaIcon },
      { name: 'Spring Boot', icon: SpringIcon },
      { name: 'MySQL', icon: MySqlIcon },
      { name: 'SQL', icon: Database },
      { name: 'Postgres', icon: PostgresIcon },
      { name: 'MSSQL', icon: MssqlIcon },
    ]
  },
  {
    category: "Professional Tools",
    items: [
      { name: 'Git', icon: Terminal },
      { name: 'GitHub', icon: GithubIcon },
      { name: 'VS Code', icon: VSCodeIcon },
      { name: 'Figma', icon: FigmaIcon },
      { name: 'IntelliJ', icon: IntelliJIcon },
      { name: 'Cursor', icon: Monitor },
    ]
  }
]

const CoreSkillItem = ({ item }) => (
  <motion.div
    initial={{ opacity: 0, x: -20 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true }}
    whileHover={{ y: -5 }}
    className="flex flex-col items-center p-6 rounded-[2rem] bg-white/5 border border-white/5 hover:border-white/20 transition-all group relative overflow-hidden backdrop-blur-md w-full"
  >
    <div className="absolute inset-0 bg-gradient-to-t from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
    <div className="p-4 rounded-2xl bg-white/5 mb-4 relative z-10 group-hover:scale-110 transition-transform shadow-inner">
      <item.icon size={24} className="text-white/60 group-hover:text-white transition-colors" />
    </div>
    <span className="text-[10px] font-black tracking-[0.2em] text-white/40 group-hover:text-white/90 uppercase text-center relative z-10 transition-colors">{item.name}</span>
  </motion.div>
)

const SkillItem = ({ item }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.9 }}
    whileInView={{ opacity: 1, scale: 1 }}
    transition={{ type: "spring", stiffness: 200, damping: 20 }}
    viewport={{ once: true }}
    whileHover={{ y: -5, scale: 1.05 }}
    className="flex flex-col items-center gap-3 group/icon w-full"
  >
    <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center transition-all group-hover/icon:border-white/30 group-hover/icon:bg-white/10 shadow-lg relative overflow-hidden backdrop-blur-sm">
      <div className="absolute inset-0 bg-white/5 opacity-0 group-hover/icon:opacity-100 transition-opacity"></div>
      <item.icon size={32} className="text-white/60 group-hover/icon:text-white transition-all drop-shadow-[0_0_8px_rgba(255,255,255,0.2)]" />
    </div>
    <span className="text-[10px] sm:text-[11px] font-bold tracking-widest text-white/40 group-hover/icon:text-white/80 transition-colors text-center uppercase">{item.name}</span>
  </motion.div>
)

const Skills = () => {
  return (
    <div id="skills" className="py-32 px-4 sm:px-6 lg:px-8 flex flex-col items-center max-w-7xl mx-auto w-full overflow-hidden">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-24"
      >
        <h2 className="text-xs font-bold tracking-[0.5em] text-white/40 mb-4 uppercase">Technical Stack</h2>
        <h3 className="text-4xl sm:text-5xl font-black text-white tracking-tight">PROFESSIONAL EXPERTISE</h3>
        <div className="h-1 w-20 bg-white/20 mx-auto mt-6 rounded-full"></div>
      </motion.div>

      {/* High-level Overview Grid (Core Competencies) */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 w-full mb-32">
        {coreCompetencies.map((skill) => (
          <CoreSkillItem key={skill.name} item={skill} />
        ))}
      </div>

      <div className="w-full space-y-32">
        {skillsData.map((section) => (
          <div key={section.category} className="w-full">
            <h4 className="text-base font-bold tracking-[0.3em] text-white/20 mb-12 uppercase text-center border-b border-white/5 pb-4 max-w-md mx-auto">
              {section.category}
            </h4>
            <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-y-12 gap-x-6 sm:gap-10 justify-items-center">
              {section.items.map((skill) => (
                <SkillItem key={skill.name} item={skill} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Skills
