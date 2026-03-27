import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Briefcase, ChevronDown, ChevronUp } from 'lucide-react'

const experiences = [
  {
    role: 'Software Engineer - Full Time',
    company: 'Keydraft Technologies',
    period: 'November 2025 - Present',
    highlights: [
      'Designed and implemented a quiz generation and distribution system for automated delivery via email, improving internal engagement and communication.',
      'Developed and integrated reliable email services for automated communication workflows within the application.',
      'Built and enhanced patient invoice generation modules, enabling accurate billing and streamlined financial processes.',
      'Implemented a secure Patient Portal for viewing and paying pending bills via mobile, improving user convenience and payment rates.',
      'Integrated US-standard payment systems for secure and seamless transaction handling.',
      'Developed a smart notification system (Email, SMS, automated calls) with configurable alert schedules for overdue bills.',
      'Optimized complex SQL queries to efficiently process large datasets, significantly improving performance and system responsiveness.',
      'Identified and resolved critical, high-impact bugs, improving application stability and overall user experience.',
      'Refactored existing codebases to improve quality, maintainability, and scalability using best development practices.',
      'Focused on solving real-world problems in complex healthcare and billing domains, directly impacting business efficiency and performance.'
    ]
  },
  {
    role: 'Freelance Software Engineer',
    company: 'Independent Projects',
    period: 'May 2025 - October 2025',
    highlights: [
      'Built a Billing Software Application actively used by real businesses like printing shops, focusing on solving real-world problems.',
      'Includes features like invoice generation, transaction tracking, and customer management, helping businesses streamline their daily operations.',
      'Handled the complete lifecycle — from understanding requirements to development and deployment.',
      'Deployed using Vercel (frontend) and Docker with Spring Boot (backend), supported by PostgreSQL (Neon database).',
      'Developed strong skills in ownership, problem-solving, and delivering reliable production-ready solutions.'
    ]
  },
  {
    role: 'Software Developer Intern',
    company: 'Booking Bee',
    period: 'January 2025 - April 2025',
    highlights: [
      'Worked on building a specialized Salon Booking Application using React, Angular, NestJS, and MySQL for a seamless booking experience.',
      'Involved in fixing critical bugs, improving system performance, and implementing new features to enhance usability.',
      'Contributed to building a smooth booking flow, allowing users to easily discover services and schedule appointments.',
      'Implemented an AI-powered assistant which suggests additional services during booking, improving user engagement and business upselling.',
      'Strengthened skills in feature development, debugging, and building user-centric applications.'
    ]
  },
  {
    role: 'Software Engineer Intern',
    company: 'Botnite Innovation',
    period: 'July 2024 - December 2024',
    highlights: [
      'Contributed to building and improving the company’s official website, ensuring better performance and responsive design.',
      'Developed a real-time Invoice Management System that simplified billing operations and reduced manual effort.',
      'Worked on solving challenges related to data consistency, API performance, and system reliability.',
      'Handled deployment by containerizing applications using Docker and hosting them on Render, with Neon as the database provider.',
      'Gained strong understanding of production environments, scalability, and end-to-end application delivery.'
    ]
  },
  {
    role: 'Self-Taught Journey',
    company: 'Independent Study',
    period: 'July 2023 - June 2024',
    highlights: [
      'Started from scratch, building a strong foundation in Java Full Stack Development through curiosity and consistency.',
      'Developed real-world applications including a Shopping Cart system (React/Redux) and a Movie Ticket Booking platform (Spring Boot/MySQL).',
      'Handled complete workflows including seat selection, booking logic, and backend API integration.',
      'Developed the ability to learn independently, break down complex problems, and build scalable applications from the ground up.'
    ]
  },
]

const ExperienceCard = ({ exp, idx }) => {
  const [isExpanded, setIsExpanded] = useState(false)
  const showMore = exp.highlights.length > 2
  const displayedHighlights = isExpanded ? exp.highlights : exp.highlights.slice(0, 2)

  return (
    <motion.div
      initial={{ opacity: 0, x: 50 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ delay: idx * 0.1 }}
      viewport={{ once: true }}
      className="flex flex-col md:flex-row gap-8 md:gap-14 relative group"
    >
      <div className="w-16 h-16 rounded-full bg-white/5 border border-white/10 flex items-center justify-center shrink-0 z-10 group-hover:border-white/30 transition-all duration-300 shadow-xl backdrop-blur-sm">
        <Briefcase className="w-6 h-6 text-white/50 group-hover:text-white transition-colors" />
      </div>

      <div className="bg-white/5 p-8 rounded-[2.5rem] border border-white/5 hover:border-white/10 transition-all w-full backdrop-blur-md relative overflow-hidden group/card shadow-2xl">
        {/* Animated Gradient Background */}
        <div className="absolute inset-0 bg-gradient-to-tr from-white/5 via-transparent to-transparent opacity-0 group-hover/card:opacity-100 transition-opacity pointer-events-none"></div>

        <div className="relative z-10">
          <span className="text-xs font-bold text-white/30 tracking-widest uppercase">{exp.period}</span>
          <h4 className="text-2xl font-black mt-2 text-white group-hover/card:text-white transition-colors tracking-tight">{exp.role}</h4>
          <p className="text-white/40 font-bold mb-6 text-sm tracking-wide uppercase italic border-b border-white/5 pb-3">{exp.company}</p>

          <ul className="space-y-4">
            <AnimatePresence initial={false}>
              {displayedHighlights.map((highlight, hIdx) => (
                <motion.li
                  key={hIdx}
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="flex items-start gap-4 group/item overflow-hidden"
                >
                  <span className="w-1.2 h-1.2 rounded-full bg-white/20 mt-2.5 shrink-0 group-hover/item:bg-white transition-colors" />
                  <p className="text-white/60 group-hover/item:text-white/90 leading-relaxed text-sm sm:text-base transition-colors tracking-wide">
                    {highlight}
                  </p>
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>

          {showMore && (
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="mt-10 px-6 py-2.5 rounded-full bg-white/5 border border-white/10 flex items-center gap-2 text-[10px] font-black tracking-[0.2em] text-white/60 hover:text-white hover:bg-white/10 hover:border-white/30 uppercase transition-all group/btn relative z-20 shadow-lg"
            >
              {isExpanded ? (
                <>SEE LESS <ChevronUp size={14} className="group-hover/btn:-translate-y-0.5 transition-transform" /></>
              ) : (
                <>SEE MORE <ChevronDown size={14} className="group-hover/btn:translate-y-0.5 transition-transform" /></>
              )}
            </button>
          )}
        </div>
      </div>
    </motion.div>
  )
}

const Experience = () => {
  return (
    <div id="experience" className="py-20 max-w-6xl mx-auto px-4">
      <motion.div
        initial={{ opacity: 0, x: -30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        className="mb-16"
      >
        <h2 className="text-xs font-bold tracking-[0.5em] text-white/40 mb-4 uppercase">Career Path</h2>
        <h3 className="text-4xl sm:text-5xl font-black text-white tracking-tight italic">EXPERIENCE</h3>
      </motion.div>

      <div className="space-y-16 relative before:absolute before:inset-y-0 before:left-8 md:before:left-8 before:w-[2px] before:bg-white/5 max-md:before:hidden">
        {experiences.map((exp, idx) => (
          <ExperienceCard key={idx} exp={exp} idx={idx} />
        ))}
      </div>
    </div>
  )
}

export default Experience
