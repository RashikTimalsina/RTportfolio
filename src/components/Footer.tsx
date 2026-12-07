import { MapPin } from "lucide-react";

// One quiet line, as in the approved artifact.
// Desktop height is fixed (71px + 1px border = 72px) so Contact + footer fill exactly one screen.
const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border">
      <div className="max-w-[1200px] mx-auto px-5 md:px-[clamp(20px,4vw,48px)] py-5 md:py-0 md:h-[71px] flex flex-wrap items-center justify-center md:justify-between gap-x-2 gap-y-1 text-[13px] md:text-sm text-muted-foreground">
        <span>
          © {year} Rashik Timalsina
          <span aria-hidden="true" className="md:hidden">
            {" "}
            ·
          </span>
        </span>
        <span className="inline-flex items-center gap-1.5">
          <MapPin size={14} aria-hidden="true" />
          Kathmandu, Nepal
        </span>
      </div>
    </footer>
  );
};

export default Footer;
