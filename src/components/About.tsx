import { motion } from "framer-motion";

const stats = [
  { label: "Years Coding", value: "2+" },
  { label: "Projects Built", value: "7+" },
  { label: "GitHub Repos", value: "10+" },
  { label: "OSS Contributions", value: "3+" },
];

const facts = [
  { label: "Based in", value: "Kathmandu, Nepal" },
  { label: "Studying", value: "BCA, Divya Gyan College (TU affiliated)" },
  { label: "Focus", value: "Java backend with Spring Boot" },
  { label: "Status", value: "Available for work", available: true },
];

// Facts list: shown under the heading on desktop, at the end on mobile
const FactsList = ({ className = "" }: { className?: string }) => (
  <dl className={`border-t border-border ${className}`}>
    {facts.map((f) => (
      <div
        key={f.label}
        className="flex justify-between gap-3 lg:gap-4 py-3 lg:py-3.5 border-b border-border text-[15px]"
      >
        <dt className="text-muted-foreground">{f.label}</dt>
        <dd className="flex items-center gap-2 font-semibold text-right">
          {f.available && (
            <span
              aria-hidden="true"
              className="w-2 h-2 rounded-full bg-success"
            />
          )}
          {f.value}
        </dd>
      </div>
    ))}
  </dl>
);

const About = () => {
  return (
    <section
      id="about"
      className="section-screen scroll-mt-[69px] md:scroll-mt-[73px]"
    >
      <div className="max-w-[1200px] mx-auto px-5 md:px-[clamp(20px,4vw,48px)]">
        <div className="border-t border-border py-14 lg:py-16 flex flex-col lg:flex-row gap-0 lg:gap-20">
          {/* ── Left column: heading (+ facts on desktop) ── */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="lg:flex-[1_1_320px]"
          >
            <h2 className="mb-5 lg:mb-8 font-extrabold text-[34px] lg:text-[clamp(36px,4vw,48px)] leading-[1.1] lg:leading-[1.05] tracking-[-0.04em]">
              About Me
            </h2>
            <FactsList className="hidden lg:block" />
          </motion.div>

          {/* ── Right column: bio + stats (+ facts on mobile) ── */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:flex-[2_1_520px] min-w-0"
          >
            <div className="text-base lg:text-[19px] leading-[1.7] text-muted-foreground">
              <p className="mb-4 lg:mb-[18px]">
                <span className="text-foreground font-semibold">
                  Hi, I'm Rashik.
                </span>{" "}
                I'm a full stack Java developer from Kathmandu, Nepal, and I'm
                studying BCA at TU-affiliated Divya Gyan College.
              </p>
              <p className="mb-4 lg:mb-[18px]">
                Most of my time goes into backend work. I like building REST
                APIs with Spring Boot, setting up login and user roles with JWT,
                and designing databases that stay easy to work with as a project
                grows. For the frontend, I use React.
              </p>
              <p className="mb-7 lg:mb-9">
                When I'm not coding, I'm usually learning something new,
                contributing to open source, or looking for a good cup of
                coffee.
              </p>
            </div>

            {/* Stats: 2×2 cards on mobile, one joined strip on desktop */}
            <div className="grid grid-cols-2 gap-2.5 mb-7 lg:mb-0 lg:grid-cols-4 lg:gap-0 lg:border lg:border-border lg:rounded-[14px] lg:bg-card lg:overflow-hidden">
              {stats.map((s) => (
                <div
                  key={s.label}
                  className="p-4 rounded-xl border border-border bg-card lg:rounded-none lg:border-0 lg:border-r lg:last:border-r-0 lg:bg-transparent lg:px-5 lg:py-[22px]"
                >
                  <p className="font-extrabold text-[28px] lg:text-[34px] leading-[1.1] tracking-[-0.04em]">
                    {s.value}
                  </p>
                  <p className="mt-0.5 lg:mt-1 text-[13px] lg:text-sm text-muted-foreground">
                    {s.label}
                  </p>
                </div>
              ))}
            </div>

            <FactsList className="lg:hidden" />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
