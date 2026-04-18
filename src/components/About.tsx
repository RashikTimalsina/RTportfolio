import { motion } from "framer-motion";
import { Code2, Coffee, Lightbulb, Heart } from "lucide-react";

const stats = [
  { label: "Years Coding", value: "2+" },
  { label: "Projects Built", value: "7+" },
  { label: "GitHub Repos", value: "10+" }, 
  { label: "OSS Contributions", value: "3+" }, 
];

const loves = [
  { icon: Coffee, label: "Java" },
  { icon: Code2, label: "React" },
  { icon: Lightbulb, label: "Problem-solving" },
];

const About = () => {
  return (
    <section id="about" className="min-h-screen flex items-center section-alt">
      <div className="max-w-7xl mx-auto w-full section-padding">
        <div className="grid lg:grid-cols-5 gap-12 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-2 flex justify-center"
          >
            <div className="relative w-40 sm:w-52 lg:w-[220px]">
              <div className="relative aspect-square rounded-full shadow-[0_0_30px_hsl(var(--primary)/0.35)]">
                <img
                  className="w-full h-full rounded-full object-cover"
                  src="/about.jpg"
                  alt="Rashik Timalsina"
                />
              </div>
              <div className="absolute bottom-1 right-1 translate-x-1/4 translate-y-1/4 px-3 py-1.5 rounded-full bg-background border border-border text-xs font-medium shadow-md whitespace-nowrap">
                <span className="inline-block w-2 h-2 rounded-full bg-green-500 mr-2 animate-pulse" />
                Available for work
              </div>
            </div>
          </motion.div>

          {/* ── Content column ── */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="lg:col-span-3"
          >
            <h2 className="text-4xl sm:text-5xl font-bold mb-3">
              About <span className="gradient-text">Me</span>
            </h2>
            {/* Accent underline bar below heading */}
            <div className="w-20 h-1 gradient-bg rounded-full mb-6" />

            {/* Bio paragraphs — edit this text to personalize */}
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                I'm a passionate full-stack Java developer based in Kathmandu, Nepal,
                with a love for crafting digital experiences that are both
                functional and delightful. My journey in tech started with
                curiosity and has evolved into a craft I'm deeply committed to.
              </p>
              <p>
                I specialize in building scalable backend systems using Java and
                Spring Boot, and crafting clean frontends with React. From
                RESTful APIs to full-stack web applications, I enjoy every layer
                of the stack.
              </p>
              <p>
                When I'm not coding, you'll find me contributing to open source,
                exploring new technologies, or hunting for the perfect cup of
                coffee.
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-8">
              {stats.map((s, i) => (
                <motion.div
                  key={s.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + i * 0.08 }}
            
                  className="bg-background border border-border rounded-2xl p-4 text-center hover:border-primary/30 transition-colors"
                >
                  <div className="text-2xl sm:text-3xl font-bold gradient-text">
                    {s.value}
                  </div>
                  <div className="text-xs text-muted-foreground mt-1">
                    {s.label}
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="mt-8">
              <p className="text-sm text-muted-foreground mb-3">
                A few things I love:
              </p>
              <div className="flex flex-wrap gap-2">
                {loves.map((l) => (
                  <span
                    key={l.label}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-background border border-border text-sm hover:border-primary/40 transition-colors"
                  >
                    <l.icon size={14} className="text-primary" />
                    {l.label}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
