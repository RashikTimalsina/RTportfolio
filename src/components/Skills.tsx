import { motion } from "framer-motion";
import {
  Code,
  Server,
  Sparkles,
  Database,
  Wrench,
  FileCode,
  Atom,
  Palette,
  Box,
  Cloud,
  GitBranch,
  Terminal,
} from "lucide-react";

const groups = [
  {
    label: "Frontend",
    icon: Code,
    skills: [
      { name: "React", icon: Atom },
      { name: "TypeScript", icon: FileCode },
      { name: "Tailwind CSS", icon: Palette },
      { name: "HTML5", icon: Code },
      { name: "CSS3", icon: Palette },
    ],
  },
  {
    label: "Backend",
    icon: Server,
    skills: [
      { name: "Java", icon: FileCode },
      { name: "Spring Boot", icon: Server },
      { name: "Spring MVC", icon: Server },
      { name: "Hibernate", icon: Database },
      { name: "REST APIs", icon: Box },
      { name: "Maven", icon: Wrench },
    ],
  },
  {
    label: "Database",
    icon: Database,
    skills: [
      { name: "PostgreSQL", icon: Database },
      { name: "MySQL", icon: Database },
      { name: "MongoDB", icon: Database },
      { name: "Redis", icon: Database },
    ],
  },
  {
    label: "DevOps & Tools",
    icon: Wrench,
    skills: [
      { name: "Git", icon: GitBranch },
      { name: "GitHub", icon: GitBranch },
      { name: "Docker", icon: Box },
      { name: "Vercel", icon: Cloud },
      { name: "Linux", icon: Terminal },
      { name: "VS Code", icon: Code },
    ],
  },
  {
    label: "Currently Learning",
    icon: Sparkles,
    skills: [
      { name: "AWS", icon: Cloud },
      { name: "Microservices", icon: Box },
    ],
  },
];

const Skills = () => {
  return (

    <section
      id="skills"
      className="min-h-screen flex items-center bg-background section-alt"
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
            My <span className="gradient-text">Tech Stack</span>
          </h2>
          <div className="w-20 h-1 gradient-bg rounded-full mx-auto mb-4" />
          <p className="text-muted-foreground max-w-xl mx-auto">
            Tools and technologies I use to bring ideas to life.
          </p>
        </motion.div>

        {/* Skill groups */}
        <div className="space-y-7">
          {groups.map((group, gi) => (
            <motion.div
              key={group.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: gi * 0.05 }}
            >
              {/* Group label row */}
              <div className="flex items-center gap-3 mb-3">
                {/* Category icon badge */}
                <div className="w-8 h-8 rounded-lg bg-background border border-border flex items-center justify-center text-primary">
                  <group.icon size={16} />
                </div>
                <h3 className="text-base font-semibold text-foreground">
                  {group.label}
                </h3>
                {/* Horizontal divider line that fades out to the right */}
                <div className="flex-1 h-px bg-gradient-to-r from-border to-transparent" />
              </div>

              {/* Skill cards grid */}
              <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-6 gap-3">
                {group.skills.map((skill, si) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: si * 0.04 }}
                    className="group bg-background border border-border rounded-xl p-3 flex flex-col items-center justify-center gap-2 cursor-default hover:border-blue-500/50 hover:-translate-y-0.5 hover:shadow-[0_0_20px_hsl(var(--primary)/0.15)] transition-all"
                  >
                    {/* Skill icon with gradient bg */}
                    <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                      <skill.icon size={18} />
                    </div>
                    <span className="text-[13px] font-medium text-center leading-tight">
                      {skill.name}
                    </span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
