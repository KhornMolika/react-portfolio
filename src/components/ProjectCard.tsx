import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";

interface ProjectCardProps {
  title: string;
  description: string;
  image: string;
  tags: string[];
  liveUrl?: string;
  githubUrl?: string;
  index: number;
}

const ProjectCard = ({
  title,
  description,
  image,
  tags,
  liveUrl,
  githubUrl,
  index,
}: ProjectCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group bg-zinc-900/50 border border-emerald-900/30 rounded-2xl overflow-hidden backdrop-blur-sm hover:border-emerald-800/50 hover:shadow-xl hover:shadow-emerald-950/30 transition-all duration-300"
    >
      {/* Image */}
      <div className="relative aspect-video bg-zinc-900/50 overflow-hidden">
        <div className="w-full h-full bg-gradient-to-br from-emerald-950/50 to-zinc-900 flex items-center justify-center">
          <span className="text-4xl">{image}</span>
        </div>
        <div className="absolute inset-0 bg-emerald-950/90 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
          {liveUrl && (
            <a
              href={liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-emerald-800 rounded-full hover:bg-emerald-700 hover:scale-110 transition-all"
            >
              <ExternalLink className="w-5 h-5 text-white" />
            </a>
          )}
          {githubUrl && (
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-emerald-800 rounded-full hover:bg-emerald-700 hover:scale-110 transition-all"
            >
              <Github className="w-5 h-5 text-white" />
            </a>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="text-xl font-semibold text-white mb-2">{title}</h3>
        <p className="text-gray-400 text-sm mb-4 line-clamp-2">{description}</p>
        <div className="flex flex-wrap gap-2">
          {tags.map((tag) => (
            <span
              key={tag}
              className="px-3 py-1 bg-emerald-900/30 border border-emerald-800/50 text-emerald-400 text-xs font-medium rounded-full"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default ProjectCard;
