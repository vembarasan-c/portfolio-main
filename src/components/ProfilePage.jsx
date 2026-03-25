import React from 'react'
import { motion } from 'framer-motion'
import Hero from './Hero'

const ProfilePage = () => {
  return (
    <div className="min-h-screen pt-32 pb-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          <Hero isProfilePage={true} />
        </motion.div>
        
        {/* Additional profile details could go here */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-20 grid md:grid-cols-2 gap-12"
        >
          <div className="glass p-8 rounded-3xl border border-white/5">
            <h3 className="text-xl font-bold mb-4 text-neon-blue">Detailed Biography</h3>
            <p className="text-white/60 leading-relaxed">
              With over a decade of experience in the industry, I've worked across multiple sectors including Fintech, Healthcare, and E-commerce. My approach combines rigorous data analysis with intuitive design thinking to create products that not only look beautiful but solve real-world problems.
            </p>
          </div>
          <div className="glass p-8 rounded-3xl border border-white/5">
            <h3 className="text-xl font-bold mb-4 text-neon-pink">Professional Goals</h3>
            <p className="text-white/60 leading-relaxed">
              I am currently focused on exploring the intersection of AI and User Experience, investigating how generative models can be used to create more personalized and adaptive interfaces. I'm always looking for opportunities to collaborate on projects that push the boundaries of digital design.
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default ProfilePage
