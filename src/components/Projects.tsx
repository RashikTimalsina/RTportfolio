import { motion } from "framer-motion";
import { Github, ExternalLink, ArrowUpRight } from "lucide-react";

const projects = [
  {
    title: "RTStore ",
    description:
      "A full-stack e-commerce application with cart, payments, and admin dashboard.",
    tech: ["React", "Spring Boot", "PostgreSQL", "Stripe"],
    gradient: "from-blue-500 to-purple-500",
    github: "https://github.com/RashikTimalsina/RTStore",
    demo: "#", // ← replace with live URL or remove
  },
  {
    title: "Expense Tracker",
    description:
      "A personal finance app to track expenses, set budgets, and visualize spending.",
    tech: ["Java", "Spring Boot", "MySQL", "JWT"],
    gradient: "from-orange-500 to-red-500",
    github: "https://github.com/RashikTimalsina/expense-tracker",
    demo: "#",
  },
  {
    title: "Weather Dashboard",
    description:
      "Live weather app with forecasts, maps, and beautiful data visualization.",
    tech: ["JavaScript", "OpenWeather", "Chart.js"],
    gradient: "from-cyan-500 to-blue-500",
    github: "https://github.com/RashikTimalsina/WeatherApp",
    demo: "#",
  },
  {
    title: "Portfolio Website",
    description:
      "A pixel-perfect personal portfolio with smooth animations and dark mode.",
    tech: ["React", "Tailwind", "Framer Motion"],
    gradient: "from-pink-500 to-rose-500",
    github: "https://github.com/RashikTimalsina/RTportfolio",
    demo: "#",
  },
  {
    title: "Music MP3 Player",
    description:
      "A simple music player with playlist management, audio visualization, and custom themes.",
    tech: ["Javascript", "HTML5 Audio API", "CSS"],
    gradient: "from-emerald-500 to-teal-500",
    github: "https://github.com/RashikTimalsina/music-mp3-player",
    demo: "#",
  },
  {
    title: "Chat Application",
    description:
      "Real-time messaging app with rooms, file sharing, and typing indicators.",
    tech: ["React", "Socket.io", "Express", "Redis"],
    gradient: "from-orange-500 to-red-500",
    github: "https://github.com/RashikTimalsina/ai-chat-assistant",
    demo: "#",
  },
];

const Projects = () => {
  return (
    <section
      id="projects"
      className="min-h-screen flex items-center section-alt"
    >
      <div className="max-w-7xl mx-auto w-full section-padding">
        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold mb-3">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <div className="w-20 h-1 gradient-bg rounded-full mx-auto mb-4" />
          <p className="text-muted-foreground max-w-xl mx-auto">
            A selection of projects I've built — from prototypes to production.
          </p>
        </motion.div>

        {/* Project cards grid */}
        {/* md:grid-cols-2 lg:grid-cols-3 = responsive: 1 → 2 → 3 columns */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((p, i) => (
            <motion.article
              key={p.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.1 }}
              className="group bg-background border border-border rounded-2xl overflow-hidden hover:border-primary/40 hover:-translate-y-1 hover:shadow-[0_8px_30px_hsl(var(--primary)/0.12)] transition-all duration-300"
            >
              {/* Banner with project title */}
              <div
                className={`relative h-48 bg-gradient-to-br ${p.gradient} overflow-hidden`}
              >
                <div className="absolute inset-0 flex items-center justify-center p-6">
                  <h3 className="text-2xl font-bold text-white text-center drop-shadow-lg">
                    {p.title}
                  </h3>
                </div>
                {/* Dark overlay appears on hover — gives depth to the banner */}
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>

              {/* Card body */}
              <div className="p-6">
                <div className="flex items-start justify-between gap-2 mb-2">
                  <h3 className="text-lg font-bold">{p.title}</h3>
                  {/* Arrow icon rotates slightly on hover — subtle animation */}
                  <ArrowUpRight
                    size={18}
                    className="text-muted-foreground group-hover:text-primary group-hover:rotate-0 -rotate-12 transition-all flex-shrink-0"
                  />
                </div>

                {/* line-clamp-2 = caps description to 2 lines, adds ellipsis if longer */}
                <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                  {p.description}
                </p>

                {/* Tech stack pills */}
                <div className="flex flex-wrap gap-1.5 mb-5">
                  {p.tech.map((t) => (
                    <span
                      key={t}
                      // bg-primary/10 = very light blue tint, text-primary = blue text
                      className="px-2.5 py-1 text-xs rounded-full bg-primary/10 text-primary border border-primary/20"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                {/* GitHub + Live Demo icon buttons */}
                <div className="flex items-center gap-2">
                  <a
                    href={p.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${p.title} GitHub repository`}
                    className="w-9 h-9 rounded-lg border border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-primary/40 hover:bg-secondary transition-colors"
                  >
                    <Github size={16} />
                  </a>
                  {/* Only shows live demo button if demo URL is not "#" */}
                  {p.demo !== "#" && (
                    <a
                      href={p.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${p.title} live demo`}
                      className="w-9 h-9 rounded-lg border border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-primary/40 hover:bg-secondary transition-colors"
                    >
                      <ExternalLink size={16} />
                    </a>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* View All Projects */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mt-12"
        >
          <a
            href="https://github.com/RashikTimalsina"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl border border-border text-foreground font-semibold hover:bg-secondary hover:border-primary/40 transition-all"
          >
            <Github size={18} />
            View All Projects on GitHub
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
