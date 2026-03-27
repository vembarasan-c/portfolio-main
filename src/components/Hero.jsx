import { motion } from 'framer-motion'
import profileImg from '../assets/profile.png'

const Hero = ({ isProfilePage = false }) => {
  return (
    <div className="flex flex-col items-center min-h-[80vh] pt-20">
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 30 }}
        whileInView={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="w-full max-w-3xl"
      >
        <h2 className="text-sm font-bold tracking-[0.4em] text-white/50 mb-10 uppercase text-center">About My Professional Journey</h2>

        <div className="relative group p-[2px] rounded-[3rem] overflow-hidden">
          {/* Running Border Animation */}
          <div className="absolute inset-[-500px] bg-[conic-gradient(from_0deg,#00d2ff,#f000ff,#ffea00,#9d50bb,#00d2ff)] animate-border-run opacity-60 group-hover:opacity-100 transition-opacity"></div>

          <div className="bg-[#050b15] p-8 sm:p-16 rounded-[2.95rem] relative overflow-hidden h-full z-10">
            {/* Subtle Grid overlay on card */}
            <div className="absolute inset-0 grid-bg opacity-10 pointer-events-none"></div>

            <div className="flex flex-col items-center">
              {/* Avatar with clean border */}
              <div className="relative mb-12">
                <div className="w-40 h-40 sm:w-56 sm:h-56 rounded-full border-2 border-white/20 p-2 shadow-2xl bg-[#050b15]/50 backdrop-blur-sm">
                  <div className="w-full h-full rounded-full overflow-hidden">
                    <img
                      src={profileImg}
                      alt="Vembarasan"
                      className="w-full h-full rounded-full object-cover"
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-8 text-center w-full max-w-3xl">
                <div className="space-y-6">
                  <p className="text-white/90 leading-relaxed text-lg sm:text-xl font-medium tracking-tight">
                    I’m a <span className="text-white font-bold">Software Engineer</span> with <span className="text-white font-bold">1.5 years</span> of hands-on experience building and deploying real-world applications using <span className="text-white font-bold text-xl sm:text-2xl">Java</span>, <span className="text-white font-bold text-xl sm:text-2xl">Spring Boot</span>, and <span className="text-white font-bold">MySQL</span>.
                  </p>

                  <p className="text-white/70 text-base sm:text-lg leading-relaxed">
                    I focus on developing scalable backend systems and integrating them with clean, functional frontends. I designed, built, and deployed a <span className="text-white font-semibold">billing software system</span> for a printing shop, where it is actively used for daily operations. The system handles transactions, invoice generation, and database management in a production environment.
                  </p>

                  <p className="text-white/70 text-base sm:text-lg leading-relaxed">
                    I enjoy solving practical problems through efficient and maintainable code, and I continuously work on improving my skills across the software development lifecycle.
                  </p>

                  <p className="text-white/90 text-lg font-medium pt-6 border-t border-white/5">
                    I’m currently seeking opportunities to contribute to building reliable software systems and grow as a developer in a professional environment.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  )
}

export default Hero
