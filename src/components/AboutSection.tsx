import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Download, MapPin, Briefcase, Calendar } from "lucide-react";

const stats = [
  { label: "Project Experience", value: "3+" },
  { label: "Projects Completed", value: "20+" },
  { label: "Team Work Projects", value: "10+" },
  { label: "Technologies", value: "15+" },
];

const AboutSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-24 z-40 relative">
      <div className="container mx-auto px-6">
        <div ref={ref} className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Image */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="aspect-square rounded-2xl bg-zinc-900/50 border border-emerald-900/30 overflow-hidden">
                <div className="w-full h-full bg-gradient-to-br from-zinc-900 to-emerald-950/20 flex items-center justify-center">
                  <img src="/images/myself.jpg" alt="About Me" />
                </div>
              </div>
            </motion.div>

            {/* Content */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                About Me
              </h2>

              <p className="text-gray-400 mb-6 leading-relaxed">
                I am a motivated Web & App Developer with hands-on experience
                gained through university projects and team assignments. I have
                worked on building responsive websites and mobile applications
                using modern development technologies.
              </p>

              <p className="text-gray-400 mb-8 leading-relaxed">
                Through these projects, I developed strong skills in clean
                coding practices, user-centered design, and collaborative
                teamwork, while focusing on creating functional and
                well-structured solutions that meet project requirements.
              </p>

              <div className="flex flex-wrap gap-4 mb-8">
                <div className="flex items-center gap-2 text-sm text-gray-500">
                  <MapPin className="w-4 h-4 text-emerald-600" />
                  <span>Remote / Worldwide</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-500">
                  <Briefcase className="w-4 h-4 text-emerald-600" />
                  <span>Full-time / Freelance</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-500">
                  <Calendar className="w-4 h-4 text-emerald-600" />
                  <span>Available Now</span>
                </div>
              </div>

              <button className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-emerald-800 to-green-800 text-gray-200 rounded-lg font-medium hover:from-emerald-700 hover:to-green-700 transition-all shadow-lg shadow-emerald-950/50">
                <Download className="w-4 h-4" />
                Download Resume
              </button>
            </motion.div>
          </div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16"
          >
            {stats.map((stat, index) => (
              <div
                key={stat.label}
                className="text-center p-6 bg-zinc-900/50 border border-emerald-900/30 rounded-xl backdrop-blur-sm hover:border-emerald-800/50 transition-colors"
              >
                <div className="text-3xl md:text-4xl font-bold text-emerald-500 mb-2">
                  {stat.value}
                </div>
                <div className="text-sm text-gray-400">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
