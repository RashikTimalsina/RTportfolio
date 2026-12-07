import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Download, Eye, X } from "lucide-react";

const RESUME_PDF = "/resume.pdf";
const RESUME_IMAGE = "/resume-preview.png";

const PlaceholderCard = () => (
  <div className="aspect-[1/1.4] w-full lg:w-[420px] bg-card p-6 flex flex-col gap-5">
    <div className="flex items-start gap-3 pb-4 border-b border-border">
      <div className="flex-1 min-w-0">
        <div className="h-3 rounded bg-foreground/15 w-3/4 mb-2" />
        <div className="h-2 rounded bg-foreground/10 w-1/2" />
      </div>
    </div>
    <div className="space-y-2">
      <div className="h-2.5 rounded bg-primary/40 w-1/4 mb-1" />
      <div className="h-2 rounded bg-foreground/10" />
      <div className="h-2 rounded bg-foreground/10 w-5/6" />
      <div className="h-2 rounded bg-foreground/10 w-4/6" />
    </div>
    <div className="space-y-2">
      <div className="h-2.5 rounded bg-primary/40 w-1/3 mb-1" />
      <div className="h-2 rounded bg-foreground/10 w-5/6" />
      <div className="h-2 rounded bg-foreground/10" />
      <div className="h-2 rounded bg-foreground/10 w-3/4" />
    </div>
    <div className="space-y-2">
      <div className="h-2.5 rounded bg-primary/40 w-1/4 mb-1" />
      <div className="h-2 rounded bg-foreground/10 w-2/3" />
      <div className="h-2 rounded bg-foreground/10 w-1/2" />
    </div>
    <p className="text-xs text-center text-muted-foreground mt-auto pt-4 border-t border-border">
      Add <code className="bg-muted px-1 rounded">resume-preview.png</code> to{" "}
      <code className="bg-muted px-1 rounded">public/</code> to show real
      preview
    </p>
  </div>
);

const ResumeContent = ({ className = "" }: { className?: string }) => {
  const [imgError, setImgError] = useState(false);

  return imgError ? (
    <PlaceholderCard />
  ) : (
    <img
      src={RESUME_IMAGE}
      alt="Rashik Timalsina Resume"
      className={`block object-contain ${className}`}
      onError={() => setImgError(true)}
    />
  );
};

const Resume = () => {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden"; // prevents bg scroll behind modal
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <section
      id="resume"
      className="section-screen scroll-mt-[69px] md:scroll-mt-[73px]"
    >
      <div className="max-w-[1200px] mx-auto px-5 md:px-[clamp(20px,4vw,48px)]">
        {/* Mobile: heading → preview → buttons. lg+: text + buttons left, preview right */}
        <div className="border-t border-border py-14 lg:py-10 grid gap-6 lg:grid-cols-[minmax(0,1fr)_auto] lg:grid-rows-[1fr_auto_auto_1fr] lg:gap-x-12 xl:gap-x-20 lg:gap-y-7">
          {/* Heading + intro */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center lg:text-left lg:row-start-2"
          >
            <h2 className="mb-2.5 lg:mb-4 font-extrabold text-[34px] lg:text-[clamp(36px,4vw,48px)] leading-[1.1] lg:leading-[1.05] tracking-[-0.04em]">
              My Resume
            </h2>
            <p className="max-w-[440px] mx-auto lg:mx-0 text-[15px] lg:text-base text-muted-foreground">
              My skills, projects and education on one page.
              <span className="hidden lg:inline">
                {" "}
                You can open it here or download the PDF.
              </span>
            </p>
          </motion.div>

          {/* Preview in a framed panel */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="w-full max-w-[480px] mx-auto lg:max-w-none lg:w-auto lg:col-start-2 lg:row-start-1 lg:row-span-4 lg:self-center p-2 lg:p-3 rounded-[14px] lg:rounded-2xl border border-border bg-card"
          >
            <div className="rounded-[6px] lg:rounded-[8px] border border-border bg-white overflow-hidden">
              <ResumeContent className="w-full h-auto lg:w-auto lg:h-[min(600px,calc(100svh-190px))]" />
            </div>
          </motion.div>

          {/* CTA buttons */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="w-full max-w-[480px] mx-auto lg:max-w-none lg:mx-0 lg:row-start-3 flex flex-col lg:flex-row gap-3"
          >
            {/* View Resume */}
            <button
              onClick={() => setOpen(true)}
              className="inline-flex items-center justify-center gap-2 px-5 lg:px-6 py-[15px] whitespace-nowrap lg:py-3.5 rounded-[10px] bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-colors"
            >
              <Eye size={17} aria-hidden="true" />
              View Resume
            </button>

            {/* Download Resume  */}
            <a
              href={RESUME_PDF}
              download="Rashik_Timalsina_Resume.pdf"
              className="inline-flex items-center justify-center gap-2 px-5 lg:px-[22px] whitespace-nowrap py-3.5 lg:py-[13px] rounded-[10px] border border-border-strong bg-card text-foreground font-semibold hover:bg-secondary transition-colors"
            >
              <Download size={17} aria-hidden="true" />
              Download PDF
            </a>
          </motion.div>
        </div>
      </div>

      {/* AnimatePresence enables exit animation when modal closes */}
      <AnimatePresence>
        {open && (
          // Backdrop — clicking it closes modal
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[120] bg-black/70 flex items-center justify-center p-4"
            onClick={() => setOpen(false)}
          >
            {/* Modal card — stopPropagation prevents backdrop click from firing */}
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl max-h-[90vh] bg-card border border-border rounded-2xl overflow-hidden flex flex-col"
            >
              {/* Modal header */}
              <div className="flex items-center justify-between px-5 py-3 border-b border-border">
                <h3 className="text-base md:text-lg font-bold tracking-[-0.02em]">
                  Rashik Timalsina — Resume
                </h3>
                <div className="flex items-center gap-2">
                  {/* Download button inside modal */}
                  <a
                    href={RESUME_PDF}
                    download="Rashik_Timalsina_Resume.pdf"
                    className="inline-flex items-center gap-2 px-3.5 py-2 rounded-[8px] bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-colors"
                  >
                    <Download size={16} aria-hidden="true" />
                    Download
                  </a>
                  {/* Close button */}
                  <button
                    onClick={() => setOpen(false)}
                    aria-label="Close modal"
                    className="w-10 h-10 rounded-[8px] border border-border flex items-center justify-center hover:bg-secondary transition-colors"
                  >
                    <X size={18} />
                  </button>
                </div>
              </div>

              {/* Modal body — scrollable if resume is long */}
              <div className="p-4 md:p-6 overflow-auto flex items-start justify-center bg-background">
                <div className="w-full max-w-lg">
                  {/* Shows full resume image in modal — same component, same fallback */}
                  <ResumeContent className="w-full max-h-[70vh] rounded-[8px] border border-border bg-white" />
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Resume;
