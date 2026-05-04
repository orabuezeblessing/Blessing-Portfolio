import { motion } from "motion/react";
import type { Project } from "../constants";

export default function ProjectCard({ project }: { project: Project }) {
  const imageIds = [
    'photo-1551288049-bbbda5366fd9', // Data
    'photo-1460925895917-afdab827c52f', // Business
    'photo-1543286386-713bcd53b371'  // Analytics
  ];
  const index = Math.max(0, parseInt(project.id) - 1);
  const imageId = imageIds[index % imageIds.length];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="grid grid-cols-1 md:grid-cols-[1fr_360px] gap-12 editorial-border pt-16 pb-12 group"
    >
      <div className="space-y-8 order-2 md:order-1">
        <div className="space-y-4">
          <div className="flex items-center gap-4">
            <span className="caption italic text-accent">{project.type}</span>
            <div className="h-px w-8 bg-line" />
            <span className="caption font-sans">{project.id}</span>
          </div>
          <h3 className="text-5xl font-serif leading-tight text-ink group-hover:text-accent transition-colors">
            {project.title}
          </h3>
          <p className="text-lg font-light leading-relaxed opacity-70 max-w-xl text-ink">
            {project.description}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-12 max-w-sm">
          {project.metrics.map(metric => (
            <div key={metric.label} className="space-y-1">
              <div className="caption italic">{metric.label}</div>
              <div className="text-3xl font-serif text-ink">{metric.value}</div>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap gap-3">
          {project.tags.map(tag => (
            <span key={tag} className="caption border border-line px-3 py-1.5 opacity-60 group-hover:opacity-100 transition-opacity text-ink">
              {tag}
            </span>
          ))}
        </div>
      </div>

      <div className="aspect-[4/5] bg-ink/10 overflow-hidden order-1 md:order-2 ring-1 ring-ink/5">
        <img 
          src={`https://images.unsplash.com/${imageId}?auto=format&fit=crop&q=80&w=800`} 
          alt={project.title} 
          className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000 ease-in-out scale-105 group-hover:scale-100"
          referrerPolicy="no-referrer"
          loading="lazy"
        />
      </div>
    </motion.div>
  );
}
