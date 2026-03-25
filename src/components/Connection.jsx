import React from 'react'
import { motion } from 'framer-motion'
import { Send, Globe, Camera, MessageSquare, Briefcase, Phone, Mail, Box, Code } from 'lucide-react'
import { GithubIcon, InstagramIcon, LinkedinIcon } from './BrandIcons'

const floatingSocials = [
  { icon: Phone, color: '#00d2ff', label: 'Phone', href: 'tel:+1234567890', top: '10%', right: '20%' },
  { icon: Mail, color: '#ffea00', label: 'Email', href: 'mailto:vembarasan@portfolio.dev', top: '35%', right: '45%' },
  { icon: InstagramIcon, color: '#f000ff', label: 'Instagram', href: 'https://instagram.com/yourprofile', top: '25%', right: '5%' },
  { icon: GithubIcon, color: '#00ff9d', label: 'GitHub', href: 'https://github.com/yourprofile', top: '55%', right: '25%' },
]

const bottomSocials = [
  { icon: LinkedinIcon, color: '#0077b5', label: 'LinkedIn', href: 'https://linkedin.com/in/yourprofile' },
  { icon: Globe, color: '#ea4c89', label: 'Dribbble', href: 'https://dribbble.com/yourprofile' },
  { icon: MessageSquare, color: '#1da1f2', label: 'Twitter', href: 'https://twitter.com/yourprofile' },
]

const Connection = () => {
  return (
    <div className="py-20 flex flex-col items-center">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <h2 className="text-sm font-bold tracking-[0.4em] text-white/40 mb-4 uppercase">Get in touch</h2>
        <h3 className="text-6xl font-black bg-clip-text text-transparent bg-gradient-to-r from-white via-white to-white/20">LET'S CONNECT</h3>
      </motion.div>

      <div className="w-full max-w-6xl grid md:grid-cols-5 gap-12 items-center">
        {/* Contact Form Card with 360 running border */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="md:col-span-3 relative p-[2px] rounded-[3rem] overflow-hidden group"
        >
          {/* Running Border Animation */}
          <div className="absolute inset-[-500px] bg-[conic-gradient(from_0deg,#00d2ff,#f000ff,#ffea00,#9d50bb,#00d2ff)] animate-border-run opacity-40 group-hover:opacity-100 transition-opacity"></div>
          
              <div className="bg-[#050b15] p-6 sm:p-16 rounded-[2.95rem] relative z-10 overflow-hidden shadow-[0_0_50px_rgba(0,0,0,0.5)]">
            <div className="absolute inset-0 grid-bg opacity-10 pointer-events-none"></div>
            
            <form className="space-y-8 sm:space-y-10 relative z-10">
              <div className="space-y-2 sm:space-y-3 group/field">
                <label className="text-[10px] font-black tracking-[0.3em] text-white/30 uppercase ml-4 transition-colors group-focus-within/field:text-neon-blue">Name</label>
                <div className="relative p-[1px] rounded-2xl overflow-hidden bg-white/5 group-focus-within/field:bg-gradient-to-r group-focus-within/field:from-neon-blue group-focus-within/field:to-neon-purple transition-all">
                   <div className="bg-[#050b15] rounded-2xl">
                    <input 
                      type="text" 
                      placeholder="Vembarasan"
                      className="w-full bg-transparent border-none rounded-2xl py-4 sm:py-5 px-6 sm:px-8 text-white focus:outline-none placeholder:text-white/10 text-base sm:text-lg"
                    />
                   </div>
                </div>
              </div>
              
              <div className="space-y-2 sm:space-y-3 group/field">
                <label className="text-[10px] font-black tracking-[0.3em] text-white/30 uppercase ml-4 transition-colors group-focus-within/field:text-neon-pink">Email</label>
                <div className="relative p-[1px] rounded-2xl overflow-hidden bg-white/5 group-focus-within/field:bg-gradient-to-r group-focus-within/field:from-neon-pink group-focus-within/field:to-neon-purple transition-all">
                  <div className="bg-[#050b15] rounded-2xl">
                    <input 
                      type="email" 
                      placeholder="vembarasan@portfolio.dev"
                      className="w-full bg-transparent border-none rounded-2xl py-4 sm:py-5 px-6 sm:px-8 text-white focus:outline-none placeholder:text-white/10 text-base sm:text-lg"
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-2 sm:space-y-3 group/field">
                <label className="text-[10px] font-black tracking-[0.3em] text-white/30 uppercase ml-4 transition-colors group-focus-within/field:text-neon-yellow">Message</label>
                <div className="relative p-[1px] rounded-3xl overflow-hidden bg-white/5 group-focus-within/field:bg-gradient-to-r group-focus-within/field:from-neon-yellow group-focus-within/field:to-neon-pink transition-all">
                  <div className="bg-[#050b15] rounded-3xl">
                    <textarea 
                      rows="4"
                      placeholder="Tell me about your project..."
                      className="w-full bg-transparent border-none rounded-3xl py-5 sm:py-6 px-6 sm:px-8 text-white focus:outline-none placeholder:text-white/10 resize-none text-base sm:text-lg"
                    ></textarea>
                  </div>
                </div>
              </div>

              <button className="w-full py-5 sm:py-6 bg-white/5 rounded-full border border-white/5 flex items-center justify-center gap-4 hover:bg-white hover:text-black transition-all group overflow-hidden relative shadow-[0_10px_30px_rgba(255,255,255,0.02)]">
                <span className="relative z-10 font-black tracking-[0.2em] text-xs sm:text-sm uppercase">Send Discovery Request</span>
                <Send size={18} className="relative z-10 group-hover:translate-x-2 group-hover:-translate-y-2 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-r from-neon-blue to-neon-pink opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-0"></div>
              </button>
            </form>
          </div>
        </motion.div>

        {/* Social / Floating Icons - Hiding on very small screens */}
        <div className="md:col-span-2 flex flex-col items-center md:items-start space-y-12 sm:space-y-16 pl-0 md:pl-10 max-md:mt-12">
          <div className="relative w-full max-w-[350px] h-[300px] sm:h-[350px] max-sm:hidden">
             {/* Floating Icons */}
             {floatingSocials.map((social, idx) => (
                <motion.a
                  key={idx}
                  href={social.href}
                  animate={{ 
                    y: [0, -15, 0],
                  }}
                  transition={{ 
                    duration: 4 + idx, 
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  className="absolute glass p-4 sm:p-5 rounded-2xl sm:rounded-3xl border border-white/10 shadow-[0_0_20px_rgba(255,255,255,0.02)] group transition-all"
                  style={{ 
                    top: social.top, 
                    right: social.right,
                    zIndex: 10 + idx,
                    borderColor: `${social.color}20`
                  }}
                  title={social.label}
                >
                  <social.icon size={28} style={{ color: social.color }} className="opacity-60 group-hover:opacity-100 transition-opacity sm:w-[36px] sm:h-[36px]" />
                  <div className="absolute inset-0 bg-current opacity-0 group-hover:opacity-5 rounded-3xl transition-opacity" style={{ color: social.color }}></div>
                </motion.a>
             ))}
             
             {/* Main Social Grid */}
             <div className="absolute bottom-0 left-0 flex gap-4 sm:gap-6">
                {bottomSocials.map((social, idx) => (
                  <motion.a
                    key={idx}
                    href={social.href}
                    whileHover={{ scale: 1.2, y: -5 }}
                    className="w-12 h-12 sm:w-16 sm:h-16 glass rounded-xl sm:rounded-2xl border border-white/10 flex items-center justify-center cursor-pointer group hover:bg-white/5 transition-all shadow-[0_10px_20px_rgba(0,0,0,0.3)]"
                    style={{ borderColor: `${social.color}40` }}
                    title={social.label}
                  >
                    <social.icon size={22} style={{ color: social.color }} className="opacity-60 group-hover:opacity-100 transition-opacity sm:w-[28px] sm:h-[28px]" />
                  </motion.a>
                ))}
             </div>
          </div>

          {/* Fallback Social Grid for Mobile (when floating is hidden) */}
          <div className="sm:hidden flex gap-4 mb-8">
             {[...floatingSocials, ...bottomSocials].map((social, idx) => (
                <a key={idx} href={social.href} className="w-10 h-10 glass rounded-lg border border-white/10 flex items-center justify-center" title={social.label}>
                   <social.icon size={18} style={{ color: social.color }} />
                </a>
             ))}
          </div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6 pt-10"
          >
             <h4 className="text-3xl font-black leading-tight">Open for new <span className="text-neon-pink">opportunities</span> and collaborations.</h4>
             <p className="text-white/40 leading-relaxed font-medium text-lg">Currently based in the digital cloud. Working globally with high-impact teams to build the future of software.</p>
          </motion.div>
        </div>
      </div>
    </div>
  )
}

export default Connection
