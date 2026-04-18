import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Github,
  Linkedin,
  Mail,
  ArrowRight,
  Download,
  ArrowDown,
} from "lucide-react";

const roles = [
  "Full Stack Java Developer",
  "React Developer",
  "Spring Boot Developer",
  "Backend Engineer",
];

const Typewriter = () => {
  const [idx, setIdx] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = roles[idx];
    const speed = deleting ? 40 : 90;
    const t = setTimeout(() => {
      if (!deleting) {
        setText(current.slice(0, text.length + 1));
        if (text.length + 1 === current.length)
          setTimeout(() => setDeleting(true), 1400);
      } else {
        setText(current.slice(0, text.length - 1));
        if (text.length - 1 === 0) {
          setDeleting(false);
          setIdx((idx + 1) % roles.length);
        }
      }
    }, speed);
    return () => clearTimeout(t);
  }, [text, deleting, idx]);

  return (
    <span className="gradient-text">
      {text}
      <span className="inline-block w-[2px] h-[1em] bg-primary ml-1 align-middle animate-pulse" />
    </span>
  );
};

const socials = [
  { icon: Github, href: "https://github.com/RashikTimalsina", label: "GitHub" },
  {
    icon: Linkedin,
    href: "https://www.linkedin.com/in/rashik-timalsina-2757482a5/",
    label: "LinkedIn",
  },
  { icon: Mail, href: "mailto:rashiktimalsina505@gmail.com", label: "Email" },
];

const Hero = () => {
  const scrollTo = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  const [visible, setVisible] = useState(true);
  useEffect(() => {
    const onScroll = () => {
      const heroHeight =
        document.getElementById("home")?.offsetHeight || window.innerHeight;
      setVisible(window.scrollY < heroHeight * 0.8);
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section
      id="home"
      className=" relative min-h-screen flex items-center justify-center pt-16"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="text-muted-foreground text-lg mb-4 font-medium"
        >
          Hi 👋, I'm
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.7 }}
          className="text-5xl sm:text-6xl md:text-7xl font-extrabold tracking-tight mb-6"
        >
          <span className="gradient-text">Rashik Timalsina</span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="text-2xl sm:text-3xl md:text-4xl font-bold mb-6 h-[1.4em]"
        >
          <Typewriter />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.65, duration: 0.6 }}
          className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto mb-10"
        >
          I build fast, scalable, and beautiful web experiences.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12"
        >
          <button
            onClick={() => scrollTo("projects")}
            className="group inline-flex items-center gap-2 px-7 py-3.5 rounded-xl gradient-bg text-primary-foreground font-semibold shadow-glow hover:shadow-glow-strong transition-all hover:scale-105"
          >
            View My Work
            <ArrowRight
              size={18}
              className="group-hover:translate-x-1 transition-transform"
            />
          </button>
          <button
            onClick={() => scrollTo("resume")}
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl border border-border text-foreground font-semibold hover:bg-secondary transition-all"
          >
            <Download size={18} />
            Download Resume
          </button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.6 }}
          className="flex items-center justify-center gap-3"
        >
          {socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target={s.href.startsWith("mailto") ? "_self" : "_blank"}
              rel="noopener noreferrer"
              aria-label={s.label}
              className="w-12 h-12 rounded-xl border border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-primary/50 hover:bg-secondary transition-all"
            >
              <s.icon size={18} />
            </a>
          ))}
        </motion.div>
      </div>
      {/* Thin floating down arrow  */}
      <AnimatePresence>
        {visible && (
          <motion.button
            onClick={() => scrollTo("about")}
            aria-label="Scroll to About"
            initial={{ opacity: 0 }}
            animate={{
              opacity: [0.4, 1, 0.4],
              y: [0, 8, 0],
            }}
            exit={{ opacity: 0 }}
            transition={{
              duration: 1.8,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute bottom-8 left-1/2 -translate-x-1/2 text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
          >
            <ArrowDown size={24} strokeWidth={1.5} />
          </motion.button>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Hero;
