import { Github, Linkedin, Mail, } from "lucide-react";

const links = [
  { name: "Home", href: "home" },
  { name: "About", href: "about" },
  { name: "Projects", href: "projects" },
  { name: "Contact", href: "contact" },
];

const socials = [
  { icon: Github, href: "https://github.com/RashikTimalsina", label: "GitHub" },
  { icon: Linkedin, href: "https://www.linkedin.com/in/rashik-timalsina-2757482a5/", label: "LinkedIn" },
  { icon: Mail, href: "mailto:rashiktimalsina505@gmail.com", label: "Email" },
];

const Footer = () => {
  const year = new Date().getFullYear();
  const scrollTo = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <footer className="border-t border-white/5 bg-card/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid sm:grid-cols-3 gap-6 items-center">
          <div className="text-center sm:text-left">
            <div className="font-bold text-lg gradient-text inline-block">Rashik Timalsina</div>
            <div className="text-xs text-muted-foreground mt-1">© {year} All rights reserved.</div>
          </div>

          <nav className="flex justify-center gap-1 flex-wrap">
            {links.map((l) => (
              <button
                key={l.href}
                onClick={() => scrollTo(l.href)}
                className="px-3 py-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors rounded-lg"
              >
                {l.name}
              </button>
            ))}
          </nav>

          <div className="flex justify-center sm:justify-end gap-2">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className="w-9 h-9 rounded-lg glass flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-primary/40 transition-all"
              >
                <s.icon size={15} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
