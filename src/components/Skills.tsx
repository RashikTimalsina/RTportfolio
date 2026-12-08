import { motion } from "framer-motion";

// Order and items follow the approved artifact (Backend first, Spring Security added)
const groups = [
  {
    label: "Backend",
    skills: [
      "Java",
      "Spring Boot",
      "Spring MVC",
      "Spring Security",
      "Spring Data JPA",
      "Hibernate",
      "REST APIs",
      "Maven",
      "JUnit",
      "Mockito",
    ],
  },
  {
    label: "Database",
    skills: ["PostgreSQL", "MySQL", "MongoDB"],
  },
  {
    label: "Frontend",
    skills: [
      "React",
      "Javascript",
      "TypeScript",
      "Tailwind CSS",
      "HTML5",
      "CSS3",
    ],
  },
  {
    label: "DevOps & Tools",
    skills: [
      "Git",
      "GitHub",
      "Docker",
      "Postman",
      "Vercel",
      "Linux",
      "VS Code",
      "Intellij Idea",
    ],
  },
  {
    label: "Concepts Learned",
    skills: [
      "OOP Principles",
      "SOLID Principles",
      "Layered Architecture",
      "ACID Transactions",
      "Role-based Access Control (RBAC)",
    ],
  },
  {
    label: "Currently Learning",
    skills: ["AWS", "Microservices"],
  },
];

const Skills = () => {
  return (
    <section
      id="skills"
      className="section-screen scroll-mt-[69px] md:scroll-mt-[73px]"
    >
      <div className="max-w-[1200px] mx-auto px-5 md:px-[clamp(20px,4vw,48px)]">
        <div className="border-t border-border py-14 md:py-16">
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mb-7 md:mb-10 text-center md:text-left font-extrabold text-[34px] md:text-[clamp(36px,4vw,48px)] leading-[1.1] md:leading-[1.05] tracking-[-0.04em]"
          >
            My Tech Stack
          </motion.h2>

          {/* Mobile: stacked groups with 3-col tiles. md+: grid of group cards */}
          <div className="flex flex-col gap-7 md:grid md:grid-cols-[repeat(auto-fill,minmax(min(340px,100%),1fr))] md:gap-5">
            {groups.map((group, gi) => (
              <motion.div
                key={group.label}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: gi * 0.05 }}
                className="md:p-[26px] md:rounded-[14px] md:border md:border-border md:bg-card"
              >
                <div className="flex items-center gap-3 mb-3 md:mb-4">
                  <h3 className="text-base md:text-lg font-bold tracking-[-0.02em]">
                    {group.label}
                  </h3>
                  <span
                    aria-hidden="true"
                    className="flex-1 h-px bg-border md:hidden"
                  />
                </div>

                <ul className="grid grid-cols-3 gap-2 md:flex md:flex-wrap">
                  {group.skills.map((skill) => (
                    <li
                      key={skill}
                      className="flex items-center justify-center min-h-[52px] px-1.5 py-2 rounded-[10px] border border-border bg-card text-sm font-medium text-center leading-[1.25] md:min-h-0 md:px-3 md:py-1.5 md:rounded-[8px] md:bg-background md:text-[15px]"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
