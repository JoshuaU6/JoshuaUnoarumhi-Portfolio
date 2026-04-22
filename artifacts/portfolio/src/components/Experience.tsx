import { motion } from "framer-motion";

export function Experience() {
  const experiences = [
    {
      id: "exp-1",
      role: "Senior Software Engineer",
      company: "Tech Enterprise",
      period: "2020 - Present",
      description: "Leading the development of core infrastructure systems, mentoring junior engineers, and driving architectural decisions for scalable enterprise solutions."
    },
    {
      id: "exp-2",
      role: "Software Engineer",
      company: "Innovate Labs",
      period: "2017 - 2020",
      description: "Developed and maintained highly available microservices, improved database query performance by 60%, and implemented CI/CD pipelines."
    },
    {
      id: "exp-3",
      role: "Frontend Developer",
      company: "Creative Digital",
      period: "2015 - 2017",
      description: "Built responsive, accessible web applications and complex interactive interfaces using React and modern CSS frameworks."
    }
  ];

  return (
    <section id="experience" className="py-32 px-6 max-w-3xl mx-auto relative">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mb-16"
      >
        <h2 className="text-primary font-mono tracking-widest uppercase text-sm mb-4">Career Path</h2>
        <h3 className="text-4xl md:text-5xl font-display font-bold">Experience</h3>
      </motion.div>

      <div className="relative">
        {/* Timeline line */}
        <div className="absolute left-0 md:left-8 top-0 bottom-0 w-px bg-border/50" />

        <div className="space-y-12">
          {experiences.map((exp, i) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="relative pl-8 md:pl-24"
            >
              {/* Timeline dot */}
              <div className="absolute left-[-4px] md:left-[28px] top-1.5 w-2 h-2 rounded-full bg-primary ring-4 ring-background" />
              
              <div className="flex flex-col md:flex-row md:items-baseline md:justify-between mb-2 gap-2">
                <h4 className="text-xl font-bold font-display text-foreground">{exp.role}</h4>
                <span className="font-mono text-sm text-primary">{exp.period}</span>
              </div>
              
              <div className="text-lg font-medium text-muted-foreground mb-4">
                {exp.company}
              </div>
              
              <p className="text-muted-foreground text-sm leading-relaxed">
                {exp.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
