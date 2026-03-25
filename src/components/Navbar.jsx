import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Code, Globe, Camera, MessageSquare, Briefcase } from 'lucide-react'
import { GithubIcon, InstagramIcon, LinkedinIcon } from './BrandIcons'

const navLinks = [
  { name: 'HOME', href: '#hero' },
  { name: 'EXPERIENCE', href: '#experience' },
  { name: 'PROJECTS', href: '#projects' },
  { name: 'DETAILS', href: '/details' },
  { name: 'CONNECT', href: '#connection' },
]

const socialLinks = [
  { icon: GithubIcon, href: 'https://github.com/yourprofile', label: 'GitHub' },
  { icon: LinkedinIcon, href: 'https://linkedin.com/in/yourprofile', label: 'LinkedIn' },
  { icon: InstagramIcon, href: 'https://instagram.com/yourprofile', label: 'Instagram' },
  { icon: MessageSquare, href: 'https://twitter.com/yourprofile', label: 'Twitter' },
]

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'glass py-4' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-xl font-bold tracking-widest text-white flex items-center gap-2"
        >
          VEMBARASAN <span className="text-white/40 font-normal">| Portfolio</span>
        </motion.div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link, idx) => (
            <motion.a
              key={link.name}
              href={link.href}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="text-sm font-medium tracking-widest hover:text-neon-blue transition-colors relative group"
            >
              {link.name}
              {link.name === 'ABOUT' && (
                <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-neon-blue shadow-[0_0_10px_#00d2ff]"></span>
              )}
            </motion.a>
          ))}
        </div>

        {/* Social Icons (Desktop) */}
        <div className="hidden md:flex items-center gap-4">
          {socialLinks.map((social, idx) => (
            <motion.a
              key={idx}
              href={social.href}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5 + idx * 0.1 }}
              className="text-white/60 hover:text-white transition-colors"
            >
              <social.icon size={18} />
            </motion.a>
          ))}
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <button onClick={() => setIsOpen(!isOpen)} className="text-white">
            {isOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Nav Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden glass overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-4">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="block text-lg font-medium tracking-widest hover:text-neon-blue"
                >
                  {link.name}
                </a>
              ))}
              <div className="flex gap-6 pt-4">
                {socialLinks.map((social, idx) => (
                  <a key={idx} href={social.href} className="text-white/60">
                    <social.icon size={24} />
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}

export default Navbar
