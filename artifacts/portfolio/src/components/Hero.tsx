import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Download } from "lucide-react";
import heroBg from "@/assets/hero-bg.png";

export function Hero() {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 1200], [0, 180]);
  const opacity = useTransform(scrollY, [0, 300, 900], [1, 1, 0]);

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background">
      <div className="absolute inset-0 z-0">
        <img
          src={heroBg}
          alt=""
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/10 via-background/50 to-background" />
        <div className="absolute inset-0 bg-grid-white/[0.02]" />
      </div>

      <motion.div
        style={{ y: y1, opacity }}
        className="relative z-10 max-w-5xl mx-auto px-6 w-full flex flex-col items-center text-center"
      >
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mb-8 relative"
        >
          <div className="w-36 h-36 md:w-44 md:h-44 rounded-full overflow-hidden border-2 border-primary/40 ring-4 ring-primary/10">
            <img
              src={`${import.meta.env.BASE_URL}profile.png`}
              alt="Joshua Unoarumhi"
              className="w-full h-full object-cover object-top"
              style={{ imageRendering: "auto" }}
            />
          </div>
          <div className="absolute -bottom-2 -right-2 bg-primary text-primary-foreground text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-lg shadow-primary/20">
            Available
          </div>
        </motion.div>

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <h2 className="text-primary font-mono tracking-widest uppercase text-sm mb-4">
            Senior Software Engineer &amp; IT Consultant
          </h2>
        </motion.div>

        <motion.h1
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-5xl md:text-7xl lg:text-8xl font-display font-bold tracking-tight mb-6"
        >
          <span className="text-gradient">Joshua</span><br />
          <span>Unoarumhi.</span>
        </motion.h1>

        <motion.p
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-lg md:text-xl text-muted-foreground max-w-2xl mb-10"
        >
          Crafting high-performance systems, seamless mobile experiences, and scalable cloud architectures with precision and intent.
        </motion.p>

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="flex flex-col sm:flex-row items-center gap-4"
        >
          <button
            onClick={() => document.getElementById('works')?.scrollIntoView({ behavior: 'smooth' })}
            className="group relative px-8 py-4 bg-primary text-primary-foreground font-semibold rounded-full overflow-hidden transition-all hover:scale-105 hover:shadow-[0_0_40px_rgba(218,165,32,0.4)] flex items-center gap-2"
          >
            <span className="relative z-10">Explore Works</span>
            <ArrowRight className="w-4 h-4 relative z-10 group-hover:translate-x-1 transition-transform" />
          </button>

          <a
            href={`${import.meta.env.BASE_URL}resume.pdf`}
            download="Joshua_Unoarumhi_CV.pdf"
            data-testid="link-download-resume"
            className="px-8 py-4 bg-secondary text-foreground font-semibold rounded-full transition-all hover:bg-secondary/80 flex items-center gap-2 border border-border"
          >
            <span>Download Resume</span>
            <Download className="w-4 h-4" />
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}
