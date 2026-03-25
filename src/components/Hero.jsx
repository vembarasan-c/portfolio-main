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
              {/* Avatar with gradient border */}
              <div className="relative mb-12">
                <div className="w-40 h-40 sm:w-56 sm:h-56 rounded-full p-1 bg-gradient-to-tr from-neon-blue via-neon-purple to-neon-pink shadow-[0_0_40px_rgba(0,210,255,0.3)]">
                  <div className="w-full h-full rounded-full bg-[#050b15] p-1 overflow-hidden">
                    <img
                      src={profileImg}
                      alt="Vembarasan"
                      className="w-full h-full rounded-full object-cover"
                    />
                  </div>
                </div>
                {/* Outer glowing rings */}
                <div className="absolute -inset-6 rounded-full border border-neon-blue/20 animate-spin-slow"></div>
                <div className="absolute -inset-3 rounded-full border border-neon-pink/20 animate-reverse-spin-slow"></div>
              </div>

              <div className="space-y-10 text-center w-full max-w-2xl">
                <p className="text-white/90 leading-relaxed text-xl sm:text-2xl font-semibold tracking-tight">
                  I'm a <span className="text-neon-blue">Software Engineer</span> specialized in building robust backends with <span className="text-neon-purple text-2xl sm:text-3xl font-bold">Java</span> and <span className="text-neon-green">Spring Boot</span>, and crafting dynamic frontends with <span className="text-neon-pink">React</span>.
                </p>

                <p className="text-white/60 text-base sm:text-lg leading-relaxed">
                  With a strong foundation in <span className="text-neon-yellow">MySQL</span> and <span className="text-white">SQL</span> database management, I deliver high-performance, scalable, and secure digital solutions.
                </p>

                <div className="space-y-4 pt-10 border-t border-white/5">
                  <h3 className="text-white/40 font-bold text-xs tracking-widest uppercase">Personal philosophy:</h3>
                  <ul className="text-white/50 space-y-6 text-lg flex flex-col items-center">
                    <li className="flex items-center gap-4">
                      <span className="w-2 h-2 rounded-full bg-neon-blue shadow-[0_0_10px_#00d2ff]"></span>
                      <span>Engineering complex and scalable systems with clean code.</span>
                    </li>
                    <li className="flex items-center gap-4">
                      <span className="w-2 h-2 rounded-full bg-neon-pink shadow-[0_0_10px_#f000ff]"></span>
                      <span>Bridging technical excellence with user-centric design goals.</span>
                    </li>
                  </ul>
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
