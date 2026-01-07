import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import ProjectCard from "./ProjectCard";

const projects = [
  {
    title: "E-Commerce Platform",
    description:
      "A full-featured online store with cart, checkout, and payment integration. Built for scalability and performance.",
    image: "🛒",
    tags: ["React", "Node.js", "Stripe", "MongoDB"],
    liveUrl: "https://example.com",
    githubUrl: "https://github.com",
  },
  {
    title: "Fitness Tracker App",
    description:
      "Mobile app for tracking workouts, nutrition, and health goals with beautiful charts and progress tracking.",
    image: "💪",
    tags: ["React Native", "Firebase", "TypeScript"],
    liveUrl: "https://example.com",
    githubUrl: "https://github.com",
  },
  {
    title: "Task Management Dashboard",
    description:
      "Collaborative project management tool with real-time updates, drag-and-drop, and team features.",
    image: "📋",
    tags: ["Next.js", "Prisma", "PostgreSQL", "Tailwind"],
    liveUrl: "https://example.com",
    githubUrl: "https://github.com",
  },
  {
    title: "Social Media App",
    description:
      "Feature-rich social platform with posts, stories, messaging, and real-time notifications.",
    image: "📱",
    tags: ["Flutter", "Firebase", "Dart"],
    liveUrl: "https://example.com",
    githubUrl: "https://github.com",
  },
  {
    title: "Real Estate Website",
    description:
      "Property listing platform with advanced search, map integration, and virtual tours.",
    image: "🏠",
    tags: ["React", "Google Maps", "Node.js"],
    liveUrl: "https://example.com",
    githubUrl: "https://github.com",
  },
  {
    title: "Learning Management System",
    description:
      "Educational platform with courses, quizzes, progress tracking, and certificates.",
    image: "📚",
    tags: ["Vue.js", "Django", "AWS"],
    liveUrl: "https://example.com",
    githubUrl: "https://github.com",
  },
];

const ProjectsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="projects" className="py-24 relative z-40">
      <div className="container mx-auto px-6">
        <div ref={ref} className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-emerald-500 to-green-500 bg-clip-text text-transparent mb-4">
              Featured Projects
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              A collection of projects I've worked on, showcasing my skills in web
              and mobile development.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <ProjectCard key={project.title} {...project} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;