import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import ThemeToggle from "./ThemeToggle";

const HIRE_ME_HREF =
  "mailto:rashiktimalsina505@gmail.com?subject=Hiring%20Inquiry&body=Hi%20Rashik%2C%20I%20came%20across%20your%20portfolio%20and%20would%20love%20to%20discuss%20an%20opportunity.";

const links = [
  { name: "Home", href: "home" },
  { name: "About", href: "about" },
  { name: "Skills", href: "skills" },
  { name: "Projects", href: "projects" },
  { name: "Resume", href: "resume" },
  { name: "Contact", href: "contact" },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    links.forEach((l) => {
      const el = document.getElementById(l.href);
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => entry.isIntersecting && setActive(l.href),
        { rootMargin: "-40% 0px -55% 0px" }
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setOpen(false);
  };

  return (
    <motion.nav
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "py-3 bg-background/90 backdrop-blur-xl border-b border-border" : "py-5 bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        <button
          onClick={() => scrollTo("home")}
          className="relative w-11 h-11 rounded-xl gradient-border flex items-center justify-center font-bold text-lg tracking-tight"
          aria-label="Home"
        >
          <span className="gradient-text">RT</span>
        </button>

        <div className="hidden md:flex items-center gap-1">
          {links.map((l) => (
            <button
              key={l.href}
              onClick={() => scrollTo(l.href)}
              className={`relative px-4 py-2 text-sm font-medium transition-colors rounded-lg ${
                active === l.href ? "text-foreground" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {l.name}
              {active === l.href && (
                <motion.span
                  layoutId="activeNav"
                  className="absolute inset-0 rounded-lg bg-foreground/[0.06] -z-10"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
            </button>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-3">
          <ThemeToggle />
          <a
            href={HIRE_ME_HREF}
            target="_blank"
            rel="noopener noreferrer"
            className="relative px-5 py-2.5 rounded-xl gradient-border text-sm font-semibold hover:shadow-glow transition-shadow"
          >
            <span className="gradient-text">Hire Me</span>
          </a>
        </div>

        <div className="flex md:hidden items-center gap-2">
          <ThemeToggle />
          <button
            className="p-2 text-foreground"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "tween", duration: 0.3 }}
            className="md:hidden fixed top-[68px] right-0 bottom-0 w-72 bg-card/95 backdrop-blur-xl border-l border-border p-6 flex flex-col gap-2"
          >
            {links.map((l) => (
              <button
                key={l.href}
                onClick={() => scrollTo(l.href)}
                className={`text-left px-4 py-3 rounded-xl transition-colors ${
                  active === l.href
                    ? "bg-primary/10 text-foreground"
                    : "text-muted-foreground hover:bg-foreground/5"
                }`}
              >
                {l.name}
              </button>
            ))}
            <a
              href={HIRE_ME_HREF}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="mt-4 px-5 py-3 rounded-xl gradient-bg font-semibold text-primary-foreground text-center"
            >
              Hire Me
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;
