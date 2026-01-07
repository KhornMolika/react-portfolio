import { motion } from "framer-motion";
import {
  Heart,
  Code,
  Palette,
  Github,
  Linkedin,
  Twitter,
  Mail,
  ArrowUp,
} from "lucide-react";

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative z-40 border-t border-emerald-900/30 bg-zinc-950/50 backdrop-blur-sm">
      <div className="container mx-auto px-6 py-12">
        <div className="max-w-6xl mx-auto">
          {/* Main Footer Content */}
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            {/* Brand Section */}
            <div>
              <h3 className="text-xl font-bold bg-gradient-to-r from-emerald-500 to-green-500 bg-clip-text text-transparent mb-3">
                KHORN Molika
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed mb-4">
                Developing impactful digital solutions through academic projects
                and hands-on experience.
              </p>
              <div className="flex gap-3">
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 bg-emerald-900/30 border border-emerald-800/50 rounded-lg flex items-center justify-center text-emerald-500 hover:bg-emerald-800 hover:text-white transition-all"
                >
                  <Github className="w-4 h-4" />
                </a>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 bg-emerald-900/30 border border-emerald-800/50 rounded-lg flex items-center justify-center text-emerald-500 hover:bg-emerald-800 hover:text-white transition-all"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
                <a
                  href="https://twitter.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 bg-emerald-900/30 border border-emerald-800/50 rounded-lg flex items-center justify-center text-emerald-500 hover:bg-emerald-800 hover:text-white transition-all"
                >
                  <Twitter className="w-4 h-4" />
                </a>
                <a
                  href="mailto:hello@example.com"
                  className="w-9 h-9 bg-emerald-900/30 border border-emerald-800/50 rounded-lg flex items-center justify-center text-emerald-500 hover:bg-emerald-800 hover:text-white transition-all"
                >
                  <Mail className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-white font-semibold mb-3">Quick Links</h4>
              <ul className="space-y-2">
                {["Home", "About", "Projects", "Skills", "Contact"].map(
                  (item) => (
                    <li key={item}>
                      <a
                        href={`#${item.toLowerCase()}`}
                        onClick={(e) => {
                          e.preventDefault();
                          document
                            .getElementById(
                              item.toLowerCase() === "home"
                                ? "hero"
                                : item.toLowerCase()
                            )
                            ?.scrollIntoView({ behavior: "smooth" });
                        }}
                        className="text-gray-400 hover:text-emerald-400 text-sm transition-colors inline-block hover:translate-x-1 duration-200"
                      >
                        {item}
                      </a>
                    </li>
                  )
                )}
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h4 className="text-white font-semibold mb-3">Get in Touch</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>
                  <span className="text-emerald-500">Email:</span>{" "}
                  molikakhorn71@gmail.com
                </li>
                <li>
                  <span className="text-emerald-500">Location:</span> Remote /
                  Worldwide
                </li>
                <li>
                  <span className="text-emerald-500">Availability:</span> Open
                  to opportunities
                </li>
              </ul>
            </div>
          </div>

          {/* Divider */}
          <div className="border-t border-emerald-900/30 my-8"></div>

          {/* Bottom Footer */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-gray-500">
              © {currentYear} Portfolio. All rights reserved.
            </p>
            <div className="flex items-center gap-2 text-sm text-gray-500">
              <span>Crafted with</span>
              <Heart className="w-4 h-4 text-emerald-500 fill-emerald-500 animate-pulse" />
              <span>using</span>
              <Code className="w-4 h-4 text-emerald-500" />
              <span>React &</span>
              <Palette className="w-4 h-4 text-emerald-500" />
              <span>Tailwind CSS</span>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll to Top Button */}
      <motion.button
        onClick={scrollToTop}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="fixed bottom-8 right-8 w-12 h-12 bg-gradient-to-r from-emerald-700 to-green-700 rounded-full flex items-center justify-center text-white shadow-lg shadow-emerald-950/50 hover:from-emerald-600 hover:to-green-600 transition-all z-50"
      >
        <ArrowUp className="w-5 h-5" />
      </motion.button>
    </footer>
  );
};

export default Footer;
