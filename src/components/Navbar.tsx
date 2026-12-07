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
        { rootMargin: "-40% 0px -55% 0px" },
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
    <nav
      className={`fixed top-0 left-0 right-0 z-50 bg-background border-b transition-colors duration-300 ${
        scrolled ? "border-border-strong" : "border-border"
      }`}
    >
      {/* Bar: 69px on mobile (same as original + artifact), 73px (--nav-h) from md up */}
      <div className="max-w-[1200px] mx-auto px-5 md:px-[clamp(20px,4vw,48px)] py-3 md:py-3.5 flex items-center justify-between gap-6">
        <button
          onClick={() => scrollTo("home")}
          className="flex items-center gap-3 text-foreground"
          aria-label="Home"
        >
          <span className="w-11 h-11 md:w-10 md:h-10 rounded-[10px] bg-foreground text-background flex items-center justify-center font-extrabold text-base md:text-[15px] tracking-[-0.02em]">
            RT
          </span>
          <span className="hidden lg:inline font-bold text-base tracking-[-0.01em]">
            Rashik Timalsina
          </span>
        </button>

        <div className="hidden md:flex items-center gap-5 lg:gap-7">
          {links.map((l) => (
            <button
              key={l.href}
              onClick={() => scrollTo(l.href)}
              className={`py-2 text-[15px] font-medium transition-colors ${
                active === l.href
                  ? "text-foreground"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {l.name}
            </button>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-2.5">
          <ThemeToggle />
          <a
            href={HIRE_ME_HREF}
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-[11px] rounded-[10px] bg-primary text-primary-foreground text-[15px] font-semibold leading-[1.45] hover:bg-primary/90 transition-colors"
          >
            Hire Me
          </a>
        </div>

        <div className="flex md:hidden items-center gap-2">
          <ThemeToggle />
          <button
            className={`w-11 h-11 rounded-[10px] border flex items-center justify-center transition-colors ${
              open
                ? "bg-foreground border-foreground text-background"
                : "border-border text-foreground hover:bg-secondary"
            }`}
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden fixed top-[69px] inset-x-0 bottom-0 bg-background flex flex-col overflow-y-auto overscroll-contain"
          >
            <div className="flex flex-col px-5 pt-4">
              {links.map((l) => (
                <button
                  key={l.href}
                  onClick={() => scrollTo(l.href)}
                  className="flex items-center justify-between py-[18px] border-b border-border text-left text-[26px] font-bold leading-tight tracking-[-0.03em] text-foreground"
                >
                  {l.name}
                  {active === l.href && (
                    <span className="font-mono text-xs font-normal tracking-normal text-primary-text">
                      you are here
                    </span>
                  )}
                </button>
              ))}
            </div>
            <div className="mt-auto px-5 pt-5 pb-8 flex flex-col gap-3.5">
              <a
                href={HIRE_ME_HREF}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
                className="flex items-center justify-center px-5 py-[15px] rounded-[10px] bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-colors"
              >
                Hire Me
              </a>
              <p className="text-center text-[13px] text-muted-foreground">
                rashiktimalsina505@gmail.com
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
