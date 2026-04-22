import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { Mail, Linkedin, ArrowUpRight, Send, CheckCircle2 } from "lucide-react";
import { SiGithub, SiWhatsapp } from "react-icons/si";

const contactMethods = [
  {
    id: "email",
    label: "Email",
    value: "unoarumhij@gmail.com",
    href: "mailto:unoarumhij@gmail.com",
    icon: Mail,
    external: false,
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    value: "joshua-unoarumhi",
    href: "https://linkedin.com/in/joshua-unoarumhi/",
    icon: Linkedin,
    external: true,
  },
  {
    id: "whatsapp",
    label: "WhatsApp",
    value: "+234 903 491 4129",
    href: "https://wa.me/2349034914129",
    icon: SiWhatsapp,
    external: true,
  },
  {
    id: "github",
    label: "GitHub",
    value: "JoshuaU6",
    href: "https://github.com/JoshuaU6",
    icon: SiGithub,
    external: true,
  },
];

export function Contact() {
  const [sent, setSent] = useState(false);
  const [focused, setFocused] = useState<string | null>(null);
  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);

  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const nameVal = nameRef.current?.value?.trim() ?? "";
    const emailVal = emailRef.current?.value?.trim() ?? "";
    const messageVal = messageRef.current?.value?.trim() ?? "";
    if (!nameVal || !emailVal || !messageVal) return;
    setError(null);
    setSent(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: nameVal, email: emailVal, message: messageVal }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error((data as { error?: string }).error ?? "Failed to send.");
      }
      if (nameRef.current) nameRef.current.value = "";
      if (emailRef.current) emailRef.current.value = "";
      if (messageRef.current) messageRef.current.value = "";
      setTimeout(() => setSent(false), 5000);
    } catch (err) {
      setSent(false);
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    }
  };

  return (
    <section id="contact" className="py-32 px-6 max-w-6xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mb-16"
      >
        <p className="text-primary font-mono tracking-widest uppercase text-sm mb-3">
          What's Next?
        </p>
        <h3 className="text-5xl md:text-7xl font-display font-bold">
          Get In Touch
        </h3>
      </motion.div>

      <div className="grid lg:grid-cols-2 gap-16 items-start">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-muted-foreground text-lg leading-relaxed mb-10">
            I'm currently open to new opportunities and interesting projects.
            Fill in the form or reach out directly through any channel below.
            I respond promptly.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {contactMethods.map((method, i) => {
              const Icon = method.icon;
              return (
                <motion.a
                  key={method.id}
                  href={method.href}
                  target={method.external ? "_blank" : undefined}
                  rel={method.external ? "noopener noreferrer" : undefined}
                  data-testid={`link-${method.id}`}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.07 }}
                  whileHover={{ y: -3 }}
                  className="group flex items-center gap-4 p-5 bg-card border border-border rounded-2xl hover:border-primary/50 transition-all duration-300 relative overflow-hidden"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="shrink-0 w-10 h-10 rounded-lg bg-secondary flex items-center justify-center text-primary group-hover:scale-110 transition-transform duration-300 relative z-10">
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="relative z-10 min-w-0 flex-1">
                    <p className="text-xs font-mono text-primary uppercase tracking-widest mb-0.5">
                      {method.label}
                    </p>
                    <p className="text-sm text-foreground font-medium truncate">
                      {method.value}
                    </p>
                  </div>
                  <ArrowUpRight className="shrink-0 w-3.5 h-3.5 text-muted-foreground group-hover:text-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300 relative z-10" />
                </motion.a>
              );
            })}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <form
            onSubmit={handleSubmit}
            className="relative bg-card border border-border rounded-3xl p-8 md:p-10 overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-48 h-48 bg-primary/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl pointer-events-none" />

            <div className="space-y-5 relative z-10">
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.15 }}
              >
                <label className="block text-xs font-mono text-muted-foreground uppercase tracking-widest mb-2">
                  Your Name
                </label>
                <div
                  className={`relative rounded-xl border transition-colors duration-300 ${
                    focused === "name" ? "border-primary" : "border-border"
                  }`}
                >
                  <input
                    ref={nameRef}
                    type="text"
                    required
                    onFocus={() => setFocused("name")}
                    onBlur={() => setFocused(null)}
                    placeholder="e.g. Alex Johnson"
                    data-testid="input-name"
                    className="w-full bg-transparent px-5 py-4 text-foreground placeholder:text-muted-foreground/50 text-sm outline-none rounded-xl"
                  />
                  {focused === "name" && (
                    <motion.div
                      layoutId="input-glow"
                      className="absolute inset-0 rounded-xl ring-1 ring-primary/30 pointer-events-none"
                    />
                  )}
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.22 }}
              >
                <label className="block text-xs font-mono text-muted-foreground uppercase tracking-widest mb-2">
                  Email Address
                </label>
                <div
                  className={`relative rounded-xl border transition-colors duration-300 ${
                    focused === "email" ? "border-primary" : "border-border"
                  }`}
                >
                  <input
                    ref={emailRef}
                    type="email"
                    required
                    onFocus={() => setFocused("email")}
                    onBlur={() => setFocused(null)}
                    placeholder="you@example.com"
                    data-testid="input-email"
                    className="w-full bg-transparent px-5 py-4 text-foreground placeholder:text-muted-foreground/50 text-sm outline-none rounded-xl"
                  />
                  {focused === "email" && (
                    <motion.div
                      layoutId="input-glow"
                      className="absolute inset-0 rounded-xl ring-1 ring-primary/30 pointer-events-none"
                    />
                  )}
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.29 }}
              >
                <label className="block text-xs font-mono text-muted-foreground uppercase tracking-widest mb-2">
                  Message
                </label>
                <div
                  className={`relative rounded-xl border transition-colors duration-300 ${
                    focused === "message" ? "border-primary" : "border-border"
                  }`}
                >
                  <textarea
                    ref={messageRef}
                    required
                    rows={5}
                    onFocus={() => setFocused("message")}
                    onBlur={() => setFocused(null)}
                    placeholder="Tell me about your project or opportunity..."
                    data-testid="input-message"
                    className="w-full bg-transparent px-5 py-4 text-foreground placeholder:text-muted-foreground/50 text-sm outline-none resize-none rounded-xl"
                  />
                  {focused === "message" && (
                    <motion.div
                      layoutId="input-glow"
                      className="absolute inset-0 rounded-xl ring-1 ring-primary/30 pointer-events-none"
                    />
                  )}
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.36 }}
              >
                <button
                  type="submit"
                  disabled={sent}
                  data-testid="btn-send"
                  data-sent={sent ? "true" : "false"}
                  className="w-full flex items-center justify-center gap-3 py-4 px-8 bg-primary text-primary-foreground font-semibold rounded-xl transition-all duration-300 hover:shadow-[0_0_30px_rgba(218,165,32,0.35)] hover:scale-[1.02] active:scale-[0.98] disabled:opacity-80"
                >
                  {sent ? (
                    <>
                      <CheckCircle2 className="w-5 h-5" />
                      <span>Message Sent!</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Send Message</span>
                    </>
                  )}
                </button>

                {error && (
                  <p className="text-sm text-red-400 text-center pt-1">{error}</p>
                )}
              </motion.div>
            </div>
          </form>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: 0.4 }}
        className="mt-20 pt-10 border-t border-border flex justify-center"
      >
        <p className="font-mono text-xs text-muted-foreground text-center">
          Designed &amp; Engineered by{" "}
          <span className="text-foreground font-bold">Joshua Unoarumhi</span>
        </p>
      </motion.div>
    </section>
  );
}
