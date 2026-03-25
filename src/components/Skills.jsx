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

const existingSkills = [
  { name: 'Frontend Dev', icon: Globe, color: 'neon-blue' },
  { name: 'UI/UX Design', icon: Palette, color: 'neon-pink' },
  { name: 'React / Next.js', icon: Code2, color: 'neon-yellow' },
  { name: 'System Design', icon: Layers, color: 'neon-purple' },
  { name: 'Backend / API', icon: Database, color: 'neon-green' },
  { name: 'Cloud Computing', icon: Cpu, color: 'neon-blue' },
]

const technicalSkills = [
  { name: 'HTML5', icon: HtmlIcon, color: '#e34f26' },
  { name: 'CSS3', icon: CssIcon, color: '#1572b6' },
  { name: 'JavaScript', icon: JsIcon, color: '#f7df1e' },
  { name: 'Tailwind', icon: TailwindIcon, color: '#06b6d4' },
  { name: 'Bootstrap', icon: BootstrapIcon, color: '#7952b3' },
  { name: 'React', icon: ReactIcon, color: '#61dafb' },
  { name: 'Next JS', icon: NextJsIcon, color: '#ffffff' },
  { name: 'Framer', icon: Activity, color: '#f000ff' },
  { name: 'Redux', icon: ReduxIcon, color: '#764abc' },
  { name: 'Java', icon: JavaIcon, color: '#5382a1' },
  { name: 'Spring Boot', icon: SpringIcon, color: '#6db33f' },
  { name: 'MySQL', icon: MySqlIcon, color: '#4479a1' },
  { name: 'SQL', icon: Database, color: '#00758f' },
  { name: 'Postgres', icon: PostgresIcon, color: '#336791' },
  { name: 'MSSQL', icon: MssqlIcon, color: '#a91d22' },
]

const tools = [
  { name: 'Git', icon: Terminal, color: '#f05032' },
  { name: 'GitHub', icon: GithubIcon, color: '#ffffff' },
  { name: 'VS Code', icon: VSCodeIcon, color: '#007acc' },
  { name: 'Figma', icon: FigmaIcon, color: '#f24e1e' },
  { name: 'IntelliJ', icon: IntelliJIcon, color: '#fe315d' },
  { name: 'Cursor', icon: Monitor, color: '#ffffff' },
]

const SkillCard = ({ title, items, desktopCols = 7 }) => (
  <motion.div
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    className="relative p-[3px] rounded-[2.5rem] overflow-hidden group w-full max-w-4xl mx-auto mb-16"
  >
    {/* Permanent 360 rotating border */}
    <div className="absolute inset-[-100px] bg-[conic-gradient(from_0deg,#00d2ff,#f000ff,#ffea00,#9d50bb,#00d2ff)] animate-border-run opacity-40"></div>
    
    <div className="bg-[#050b15] p-6 md:p-8 rounded-[2.4rem] relative z-10 shadow-2xl">
      <h4 className="text-base font-black tracking-[0.3em] text-white/20 mb-6 uppercase text-center border-b border-white/5 pb-4">{title}</h4>
      <div className={`grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-${desktopCols} gap-y-6 gap-x-6`}>
        {items.map((item, idx) => (
          <motion.div
            key={item.name}
            initial={{ opacity: 0, scale: 0.5 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ 
              type: "spring",
              stiffness: 260,
              damping: 20,
              delay: idx * 0.05 
            }}
            viewport={{ once: true }}
            whileHover={{ y: -8, scale: 1.15 }}
            className="flex flex-col items-center gap-3 group/icon"
          >
            <div className="w-14 h-14 glass rounded-2xl flex items-center justify-center border border-white/10 group-hover/icon:border-white/30 transition-all shadow-[0_5px_15px_rgba(0,0,0,0.5)] relative">
               <div className="absolute inset-0 bg-current opacity-5 group-hover/icon:opacity-20 rounded-2xl transition-opacity" style={{ color: item.color }}></div>
               <item.icon size={28} style={{ color: item.color }} className="drop-shadow-[0_0_8px_rgba(255,255,255,0.2)]" />
            </div>
            <span className="text-[9px] font-black tracking-widest text-white/40 group-hover/icon:text-white transition-colors text-center uppercase">{item.name}</span>
          </motion.div>
        ))}
      </div>
    </div>
  </motion.div>
)

const Skills = () => {
  return (
    <div id="skills" className="py-20 flex flex-col items-center">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <h2 className="text-sm font-bold tracking-[0.4em] text-white/50 mb-4 uppercase">Technical Skills</h2>
        <h3 className="text-5xl font-black">CORE COMPETENCIES</h3>
      </motion.div>

      {/* High-level Overview Cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 max-w-7xl px-4 lg:px-8 mb-16 w-full">
        {existingSkills.map((skill, idx) => (
          <motion.div
            key={skill.name}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: idx * 0.1 }}
            viewport={{ once: true }}
            whileHover={{ y: -5 }}
            className="flex flex-col items-center p-5 rounded-[1.5rem] glass border border-white/5 hover:border-white/20 transition-all group relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-t from-neon-blue/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <div className="p-3 rounded-xl bg-white/5 mb-3 relative z-10 group-hover:scale-110 transition-transform">
              <skill.icon size={20} className="text-white group-hover:text-neon-blue transition-colors" />
            </div>
            <span className="text-[9px] font-black tracking-widest text-white/80 uppercase text-center relative z-10">{skill.name}</span>
          </motion.div>
        ))}
      </div>

      <div className="w-full px-4 space-y-10 flex flex-col items-center">
        <SkillCard title="Development Stack" items={technicalSkills} desktopCols={7} />
        <SkillCard title="Expert Tools" items={tools} desktopCols={3} />
      </div>
    </div>
  )
}

export default Skills
