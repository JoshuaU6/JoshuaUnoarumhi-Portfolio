import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { User, Code2, Layers, Mail, Home } from "lucide-react";

export function Navigation() {
  const [activeSection, setActiveSection] = useState("hero");

  const navItems = [
    { id: "hero", icon: <Home className="w-5 h-5" />, label: "Home" },
    { id: "about", icon: <User className="w-5 h-5" />, label: "About" },
    { id: "expertise", icon: <Code2 className="w-5 h-5" />, label: "Expertise" },
    { id: "works", icon: <Layers className="w-5 h-5" />, label: "Works" },
    { id: "contact", icon: <Mail className="w-5 h-5" />, label: "Contact" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      const sections = navItems.map((item) => document.getElementById(item.id));
      const scrollPosition = window.scrollY + window.innerHeight / 2;

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(section.id);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      window.scrollTo({
        top: element.offsetTop,
        behavior: "smooth",
      });
    }
  };

  return (
    <motion.div
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, delay: 1 }}
      className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 px-2 py-2 bg-background/80 backdrop-blur-xl border border-border/50 rounded-full shadow-2xl flex items-center gap-1"
      data-testid="bottom-nav"
    >
      {navItems.map((item) => (
        <button
          key={item.id}
          onClick={() => scrollTo(item.id)}
          className={`relative p-3 rounded-full flex items-center justify-center transition-all duration-300 ${
            activeSection === item.id
              ? "text-primary-foreground"
              : "text-muted-foreground hover:text-foreground hover:bg-secondary"
          }`}
          data-testid={`nav-link-${item.id}`}
        >
          {activeSection === item.id && (
            <motion.div
              layoutId="nav-indicator"
              className="absolute inset-0 bg-primary rounded-full"
              initial={false}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
            />
          )}
          <span className="relative z-10">{item.icon}</span>
        </button>
      ))}
    </motion.div>
  );
}
