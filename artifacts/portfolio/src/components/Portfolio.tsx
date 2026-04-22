import { motion } from "framer-motion";
import { Navigation } from "./Navigation";
import { Hero } from "./Hero";
import { Works } from "./Works";
import { Contact } from "./Contact";

function About() {
  return (
    <section id="about" className="py-32 px-6 max-w-5xl mx-auto min-h-[50vh] flex items-center">
      <div className="grid md:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
        >
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">
            Engineering <br/> <span className="text-primary text-gradient">beyond code.</span>
          </h2>
          <div className="h-1 w-20 bg-primary mb-8" />
          <p className="text-muted-foreground text-lg leading-relaxed mb-6">
            A full-stack software engineer with over eight years of experience, highly proficient in creating user-focused and high-performance applications and systems. I handle all stages of the development lifecycle and prioritise strong collaboration with teams to deliver impactful products.
          </p>
          <p className="text-muted-foreground text-lg leading-relaxed mb-6">
            With a history of enhancing technical and product innovation, I leverage my knowledge to build scalable solutions that meet current and future needs, skilled in cloud technologies like AWS and Azure, focusing on reducing costs without compromising quality.
          </p>
          <p className="text-muted-foreground text-lg leading-relaxed">
            By fostering a collaborative environment, I enhance stakeholder engagement and invest in CI/CD pipelines and architecture documentation, resulting in reliable, maintainable systems while supporting and mentoring other engineers for efficient feature delivery.
          </p>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="grid grid-cols-2 gap-6"
        >
          {[
            { label: "Years Experience", value: "8+" },
            { label: "Projects Delivered", value: "40+" },
            { label: "Happy Clients", value: "25+" },
            { label: "Lines of Code", value: "1M+" }
          ].map((stat, i) => (
            <div key={i} className="p-6 bg-card border border-border rounded-2xl flex flex-col justify-center items-center text-center relative overflow-hidden group">
              <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity" />
              <span className="text-4xl font-display font-bold text-primary mb-2 relative z-10">{stat.value}</span>
              <span className="text-sm text-muted-foreground font-mono uppercase tracking-wider relative z-10">{stat.label}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function Approach() {
  const principles = [
    { title: "Understand First", desc: "Before writing a single line of code, I dive deep into the business requirements and constraints." },
    { title: "Design for Scale", desc: "Systems are architected to handle growth from day one, anticipating future bottlenecks." },
    { title: "Iterative Excellence", desc: "Continuous refinement through testing, profiling, and optimizing for both performance and DX." },
    { title: "Uncompromising Quality", desc: "Every commit, architecture diagram, and deployment is executed with precision." }
  ];

  return (
    <section id="approach" className="py-32 px-6 max-w-5xl mx-auto relative border-t border-border">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-32 bg-gradient-to-b from-primary to-transparent opacity-50" />
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mb-16 text-center"
      >
        <h2 className="text-primary font-mono tracking-widest uppercase text-sm mb-4">Methodology</h2>
        <h3 className="text-4xl md:text-5xl font-display font-bold">The Engineering Approach</h3>
      </motion.div>

      <div className="grid md:grid-cols-2 gap-8">
        {principles.map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="flex gap-6 items-start"
          >
            <div className="w-12 h-12 rounded-full border border-primary/30 flex items-center justify-center text-primary font-mono shrink-0">
              0{i+1}
            </div>
            <div>
              <h4 className="text-xl font-bold font-display mb-2">{item.title}</h4>
              <p className="text-muted-foreground leading-relaxed">{item.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function Expertise() {
  const skills = [
    {
      title: "Full-Stack Development",
      desc: "Building end-to-end web and enterprise applications using React, Next.js, Node.js, and TypeScript, from database schema to pixel-perfect UI."
    },
    {
      title: "System Architecture",
      desc: "Designing distributed systems that are resilient, observable, and built to scale, with clean service boundaries and long-term maintainability at the core."
    },
    {
      title: "Mobile Apps",
      desc: "Creating performant, cross-platform mobile experiences with React Native and Expo that feel genuinely native on both iOS and Android."
    },
    {
      title: "API Design",
      desc: "Engineering RESTful and event-driven APIs with robust authentication, thorough documentation, and the reliability that downstream teams depend on."
    },
    {
      title: "Cloud Infrastructure",
      desc: "Provisioning and automating environments on AWS, Azure, and GCP, with CI/CD pipelines, infrastructure-as-code, and cost-optimised deployments."
    },
    {
      title: "IT Consulting",
      desc: "Translating complex technical challenges into actionable strategy, advising on architecture, tooling, and process to help teams ship faster and smarter."
    },
  ];

  return (
    <section id="expertise" className="py-32 px-6 max-w-5xl mx-auto relative border-t border-border">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mb-16"
      >
        <h2 className="text-primary font-mono tracking-widest uppercase text-sm mb-4">What I Do</h2>
        <h3 className="text-4xl md:text-5xl font-display font-bold">My Expertise</h3>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {skills.map((skill, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="group p-8 bg-card border border-border rounded-2xl hover:border-primary/50 transition-colors relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="relative z-10">
              <div className="w-12 h-12 bg-secondary rounded-lg mb-6 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                <span className="font-mono font-bold text-xl">0{i+1}</span>
              </div>
              <h4 className="text-xl font-bold mb-3 font-display">{skill.title}</h4>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {skill.desc}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default function Portfolio() {
  return (
    <div className="relative bg-background text-foreground selection:bg-primary selection:text-primary-foreground min-h-screen w-full pb-32">
      <Navigation />
      <Hero />
      <About />
      <Approach />
      <Expertise />
      <Works />
      <Contact />
    </div>
  );
}
