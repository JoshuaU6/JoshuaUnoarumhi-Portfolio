import { motion } from "framer-motion";
import { ExternalLink, Github, ArrowUpRight } from "lucide-react";

type Project = {
  id: string;
  title: string;
  description: string;
  tags: string[];
  screenshot: string;
  github?: string;
  live?: string;
  label: string;
};

const projects: Project[] = [
  {
    id: "jaychat",
    title: "JayChat App",
    description:
      "Real-time full-stack chat application with WebSocket-based rooms, user authentication, and a sleek mobile-first interface.",
    tags: ["Next.js", "TypeScript", "Redis", "PostCSS", "API Router"],
    screenshot: "projects/jaychat.png",
    github: "https://github.com/JoshuaU6/jay-chat-app",
    live: "https://jay-chat-app.vercel.app",
    label: "Full-Stack App",
  },
  {
    id: "finance",
    title: "Finance Management App",
    description:
      "Personal finance platform for tracking income, expenses, and budgets in real time — with interactive dashboards and spending analytics.",
    tags: ["React", "TypeScript", "Node.js", "Clerk", "MongoDB"],
    screenshot: "projects/finance.png",
    github: "https://github.com/JoshuaU6/finance-management-application",
    live: "https://finance-management-application.vercel.app/",
    label: "Full-Stack App",
  },
  {
    id: "mtc",
    title: "MTC Groups Energy Company",
    description:
      "Corporate web presence for a leading global energy company — service showcases, project portfolios, and conversion-focused contact flows.",
    tags: ["React", "Next.js", "Tailwind CSS", "Vercel"],
    screenshot: "projects/mtc.png",
    github: "https://github.com/JoshuaU6/MTC-Groups",
    live: "https://www.mtc-groups.com",
    label: "Corporate Website",
  },
  {
    id: "manuela",
    title: "Manuela Missions Website",
    description:
      "Mission-driven NGO website with editorial layout, donation CTAs, and emotionally compelling storytelling built for a global audience.",
    tags: ["React", "TypeScript", "CSS Modules", "PostgreSQL"],
    screenshot: "projects/manuela.png",
    github: "https://github.com/JoshuaU6/ManuelaMissions-NGO",
    live: "https://www.manuelamissions.com",
    label: "NGO Website",
  },
  {
    id: "nc-productions",
    title: "NC Productions Website",
    description:
      "Creative agency site for a film, theatre, and events production company — bold visuals, portfolio galleries, and service listings.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS"],
    screenshot: "projects/ncproductions.png",
    github: "https://github.com/JoshuaU6/NCProduction-Website",
    live: "https://nc-production-website.vercel.app",
    label: "Creative Agency",
  },
  {
    id: "cornerstone",
    title: "Cornerstone Church Website",
    description:
      "Official site for CACC with service schedules, live stream integration, sermons, events, and community resources.",
    tags: ["React", "TypeScript", "Tailwind CSS", "PostgreSQL"],
    screenshot: "projects/cornerstone.png",
    live: "https://www.cacc.org.ng",
    label: "Church Website",
  },
  {
    id: "photo-curator",
    title: "Photo Curator",
    description:
      "AI-powered web app that selects the best photos from bulk uploads — built for websites, portfolios, and publications.",
    tags: ["TypeScript", "SQL", "React", "Vite", "Wouter", "Tailwind CSS", "shadcn/ui", "TanStack Query", "Node.js", "Express", "Drizzle ORM", "PostgreSQL", "GPT-4o Vision"],
    screenshot: "projects/photocurator.png",
    live: "https://photocurator.replit.app/",
    label: "AI Web App",
  },
  {
    id: "object-detection",
    title: "Object Detection App",
    description:
      "Browser-based ML app that identifies and labels objects in live video streams and uploaded images using TensorFlow.js.",
    tags: ["React", "JavaScript", "TensorFlow.js", "Vite", "Tailwind CSS"],
    screenshot: "projects/objectdetection.png",
    github: "https://github.com/JoshuaU6/object-detection-app",
    live: "https://object-detection-app-delta.vercel.app",
    label: "AI / ML",
  },
];

function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.55, delay: (index % 3) * 0.09 }}
      className="group flex flex-col bg-card border border-border rounded-2xl overflow-hidden hover:border-primary/50 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_8px_40px_rgba(218,165,32,0.1)]"
    >
      {/* Screenshot */}
      <div className="relative overflow-hidden aspect-video bg-secondary/40">
        <img
          src={`${import.meta.env.BASE_URL}${project.screenshot}`}
          alt={project.title}
          className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        <div className="absolute top-3 left-3">
          <span className="text-xs font-mono text-primary bg-background/85 backdrop-blur-sm border border-primary/30 px-2.5 py-1 rounded-full uppercase tracking-wider">
            {project.label}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 flex flex-col flex-1">
        <h4 className="text-lg font-display font-bold mb-2 leading-snug">{project.title}</h4>
        <p className="text-muted-foreground text-sm leading-relaxed flex-1 mb-5">{project.description}</p>

        <ul className="flex flex-wrap gap-2 font-mono text-xs text-muted-foreground mb-5">
          {project.tags.map((tag) => (
            <li key={tag} className="px-2.5 py-1 bg-secondary border border-border/60 rounded-full">
              {tag}
            </li>
          ))}
        </ul>

        {/* Action buttons */}
        <div className="flex items-center gap-3 mt-auto">
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-2 py-2.5 px-4 bg-primary text-primary-foreground text-sm font-bold rounded-xl hover:shadow-[0_0_24px_rgba(218,165,32,0.4)] hover:scale-[1.02] active:scale-[0.98] transition-all duration-200"
            >
              <span>Live Project</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          )}
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.title} GitHub`}
              className={`flex items-center justify-center gap-2 py-2.5 px-4 border border-border rounded-xl text-sm font-medium text-muted-foreground hover:text-primary hover:border-primary/50 transition-all duration-200 ${
                project.live ? "shrink-0" : "flex-1"
              }`}
            >
              <Github className="w-4 h-4" />
              {!project.live && <span>Source Code</span>}
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
}

export function Works() {
  return (
    <section id="works" className="py-32 px-6 max-w-7xl mx-auto border-t border-border">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mb-16"
      >
        <h2 className="text-primary font-mono tracking-widest uppercase text-sm mb-4">Selected Works</h2>
        <h3 className="text-4xl md:text-5xl font-display font-bold">Featured Projects</h3>
      </motion.div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
        {projects.map((project, i) => (
          <ProjectCard key={project.id} project={project} index={i} />
        ))}
      </div>
    </section>
  );
}
