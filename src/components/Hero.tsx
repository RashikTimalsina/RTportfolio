import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Github,
  Linkedin,
  Mail,
  Download,
  ArrowDown,
  MapPin,
} from "lucide-react";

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
      className="relative min-h-screen flex items-center pt-[69px] md:pt-[73px]"
    >
      <div className="w-full max-w-[1200px] mx-auto px-5 md:px-[clamp(20px,4vw,48px)] pt-10 pb-24 lg:py-14">
        <div className="flex flex-col items-center text-center lg:flex-row lg:items-center lg:justify-between lg:text-left gap-0 lg:gap-12">
          {/* ── Text column ── */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="order-2 lg:order-1 flex-1 min-w-0 flex flex-col items-center lg:items-start"
          >
            <h1 className="mb-4 lg:mb-5 font-extrabold text-[54px] lg:text-[clamp(52px,7.2vw,100px)] leading-[0.98] tracking-[-0.05em]">
              Rashik
              <br />
              Timalsina
            </h1>

            <p className="inline-block mb-[22px] lg:mb-7 px-3.5 pt-[5px] pb-1.5 lg:px-4 lg:pt-1.5 lg:pb-2 rounded-[8px] bg-primary text-primary-foreground font-bold text-[clamp(19px,6vw,22px)] lg:text-[clamp(22px,2.8vw,34px)] leading-[1.25] lg:leading-[1.2] tracking-[-0.03em]">
              Full Stack Java Developer
            </p>

            <p className="mb-7 lg:mb-8 max-w-[600px] font-mono text-[15px] lg:text-lg leading-[1.65] lg:leading-[1.6] text-muted-foreground">
              I build REST APIs with{" "}
              <span className="text-foreground font-semibold">
                Java and Spring Boot
              </span>
              , and the React apps that use them.
            </p>

            <div className="w-full lg:w-auto flex flex-col lg:flex-row gap-3 mb-7">
              <button
                onClick={() => scrollTo("projects")}
                className="inline-flex items-center justify-center gap-2 px-5 lg:px-[26px] py-[15px] rounded-[10px] bg-primary text-primary-foreground font-semibold leading-[1.6] hover:bg-primary/90 transition-colors"
              >
                View My Work
                <ArrowDown size={17} aria-hidden="true" />
              </button>
              <a
                href="/resume.pdf"
                download="Rashik_Timalsina_Resume.pdf"
                className="inline-flex items-center justify-center gap-2 px-5 lg:px-6 py-3.5 rounded-[10px] border border-border-strong bg-card text-foreground font-semibold leading-[1.6] hover:bg-secondary transition-colors"
              >
                <Download size={17} aria-hidden="true" />
                Download Resume
              </a>
            </div>

            <div className="flex flex-col lg:flex-row items-center gap-[18px] lg:gap-x-5 lg:gap-y-2.5 lg:flex-wrap">
              <div className="flex gap-3 lg:gap-2">
                {socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target={s.href.startsWith("mailto") ? "_self" : "_blank"}
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="w-12 h-12 lg:w-11 lg:h-11 rounded-full border border-border bg-card text-foreground flex items-center justify-center hover:border-border-strong hover:bg-secondary transition-colors"
                  >
                    <s.icon size={18} />
                  </a>
                ))}
              </div>
              <span className="flex items-center gap-1.5 text-sm lg:text-[15px] text-muted-foreground">
                <MapPin size={16} aria-hidden="true" className="hidden lg:block" />
                Kathmandu, Nepal
              </span>
            </div>
          </motion.div>

          {/* ── Photo column ── */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="order-1 lg:order-2 lg:flex-[0_1_440px] flex justify-center mb-8 lg:mb-0"
          >
            <div className="w-[220px] lg:w-[min(100%,380px)] aspect-square rounded-full border-[5px] lg:border-[6px] border-primary p-[7px] lg:p-2.5">
              <img
                src="/about.jpg"
                alt="Portrait of Rashik Timalsina"
                className="block w-full h-full rounded-full object-cover"
              />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Thin floating down arrow */}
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
