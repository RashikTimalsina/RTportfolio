import { motion } from "framer-motion";
import { Github } from "lucide-react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";

// Text, tags and tech follow the approved artifact.
// `demo` is kept: a "Live" link appears automatically once a real URL replaces "#".
const projects = [
  {
    title: "RTStore",
    path: "RashikTimalsina/RTStore",
    tag: "E-commerce",
    description:
      "An online store with a product catalog, cart, checkout and an admin dashboard. The Spring Boot API is split into clear layers and uses separate ADMIN and USER roles.",
    tech: ["React", "Spring Boot", "MySQL", "JWT"],
    github: "https://github.com/RashikTimalsina/RTStore",
    demo: "#", // ← replace with live URL or remove
  },
  {
    title: "Expense Tracker",
    path: "RashikTimalsina/expense-tracker",
    tag: "Finance",
    description:
      "An app to keep track of daily spending. Each user signs in with JWT and only sees their own data, and a React dashboard shows spending by category.",
    tech: ["React", "Spring Boot", "PostgreSQL", "JWT"],
    github: "https://github.com/RashikTimalsina/expense-tracker",
    demo: "#",
  },
  {
    title: "Chat Application",
    path: "RashikTimalsina/chat-application",
    tag: "Real-time",
    description:
      "A chat app with rooms and typing indicators. Messages arrive in real time over WebSockets, and Redis keeps track of active sessions.",
    tech: ["React", "Spring Boot", "MongoDB", "Redis"],
    github: "https://github.com/RashikTimalsina/chat-application",
    demo: "#",
  },
  {
    title: "Portfolio Website",
    path: "RashikTimalsina/RTportfolio",
    tag: "Frontend",
    description:
      "The site you are looking at. Built with React and Tailwind, with a light and a dark theme.",
    tech: ["React", "TypeScript", "Tailwind"],
    github: "https://github.com/RashikTimalsina/RTportfolio",
    demo: "#",
  },
  {
    title: "Music MP3 Player",
    path: "RashikTimalsina/music-mp3-player",
    tag: "Frontend",
    description:
      "A music player with playlists, a simple audio visualizer and a few custom themes.",
    tech: ["JavaScript", "HTML5 Audio API", "CSS"],
    github: "https://github.com/RashikTimalsina/music-mp3-player",
    demo: "#",
  },
  {
    title: "Weather App",
    path: "RashikTimalsina/WeatherApp",
    tag: "Frontend",
    description:
      "Shows live weather and forecasts, with maps and charts to make the data easy to read.",
    tech: ["JavaScript", "OpenWeather", "Chart.js"],
    github: "https://github.com/RashikTimalsina/WeatherApp",
    demo: "#",
  },
];

// The first three are shown under "Featured Projects", the rest under "Other Projects"
const featured = projects.slice(0, 3);
const other = projects.slice(3);

const linkClass =
  "inline-flex items-center gap-1.5 text-foreground font-semibold text-[15px] md:text-sm underline-offset-4 hover:underline";

const tabClass =
  "-mb-px rounded-none border-b-2 border-transparent bg-transparent px-0 pt-0 pb-3 text-[15px] md:text-base font-semibold text-muted-foreground shadow-none hover:text-foreground data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:text-foreground data-[state=active]:shadow-none";

const ProjectGrid = ({ items }: { items: typeof projects }) => (
  <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
    {items.map((p, i) => (
      <motion.article
        key={p.title}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, delay: i * 0.05 }}
        className="flex flex-col rounded-[14px] border border-border bg-card overflow-hidden hover:border-border-strong transition-colors"
      >
        <div className="flex flex-col flex-grow gap-3 p-5 md:p-6">
          <div className="flex items-baseline justify-between gap-3">
            <h3 className="text-xl font-bold tracking-[-0.03em] leading-tight">
              {p.title}
            </h3>
            <span className="shrink-0 font-mono text-xs text-primary-text">
              {p.tag}
            </span>
          </div>
          <p className="flex-grow text-[15px] leading-[1.6] text-muted-foreground">
            {p.description}
          </p>
          <ul className="flex flex-wrap gap-1.5 pt-1">
            {p.tech.map((t) => (
              <li
                key={t}
                className="px-2.5 py-[3px] rounded-[6px] border border-border font-mono text-xs text-muted-foreground"
              >
                {t}
              </li>
            ))}
          </ul>
        </div>

        {/* Footer: repo path + links */}
        <div className="flex items-center justify-between gap-3 px-5 md:px-6 py-3 border-t border-border bg-background">
          <span className="min-w-0 truncate font-mono text-xs text-muted-foreground">
            {p.path.split("/").pop()}
          </span>
          <div className="flex shrink-0 items-center gap-4">
            <a
              href={p.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${p.title} GitHub repository`}
              className={linkClass}
            >
              <Github size={16} aria-hidden="true" className="hidden md:block" />
              <span className="md:hidden">View source</span>
              <span className="hidden md:inline">Code</span>
              <span aria-hidden="true">↗</span>
            </a>
            {/* Only shows live demo link if demo URL is not "#" */}
            {p.demo !== "#" && (
              <a
                href={p.demo}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${p.title} live demo`}
                className={linkClass}
              >
                Live <span aria-hidden="true">↗</span>
              </a>
            )}
          </div>
        </div>
      </motion.article>
    ))}
  </div>
);

const Projects = () => {
  return (
    <section
      id="projects"
      className="section-screen scroll-mt-[69px] md:scroll-mt-[73px]"
    >
      <div className="max-w-[1200px] mx-auto px-5 md:px-[clamp(20px,4vw,48px)]">
        <div className="border-t border-border py-14 md:py-12">
          {/* Heading row: centred + link below on mobile, link on the right on md+ */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mb-6 md:mb-8 flex flex-col items-center gap-2 md:flex-row md:flex-wrap md:items-end md:justify-between md:gap-x-10 md:gap-y-3"
          >
            <h2 className="text-center md:text-left font-extrabold text-[34px] md:text-[clamp(36px,4vw,48px)] leading-[1.1] md:leading-[1.05] tracking-[-0.04em]">
              My Projects
            </h2>
            <a
              href="https://github.com/RashikTimalsina"
              target="_blank"
              rel="noopener noreferrer"
              className="text-foreground font-semibold text-[15px] md:text-base underline underline-offset-4 hover:text-primary-text transition-colors"
            >
              View all on GitHub ↗
            </a>
          </motion.div>

          <Tabs defaultValue="featured">
            <TabsList className="flex h-auto w-full justify-start gap-6 md:gap-8 rounded-none border-b border-border bg-transparent p-0 mb-6 md:mb-7">
              <TabsTrigger value="featured" className={tabClass}>
                Featured Projects
              </TabsTrigger>
              <TabsTrigger value="other" className={tabClass}>
                Other Projects
              </TabsTrigger>
            </TabsList>
            <TabsContent value="featured" className="mt-0">
              <ProjectGrid items={featured} />
            </TabsContent>
            <TabsContent value="other" className="mt-0">
              <ProjectGrid items={other} />
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </section>
  );
};

export default Projects;
