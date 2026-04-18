import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowDown, Eye, X } from "lucide-react";

const RESUME_PDF = "/resume.pdf";
const RESUME_IMAGE = "/resume-preview.png";

const PlaceholderCard = () => (
  <div className="aspect-[1/1.4] w-full bg-card border border-border rounded-xl p-6 flex flex-col gap-5">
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
      className={`w-full rounded-xl border border-border shadow-md object-contain ${className}`}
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
      className="min-h-screen flex items-center "
    >
      <div className="max-w-3xl mx-auto w-full section-padding">
        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10"
        >
          <h2 className="text-4xl sm:text-5xl font-bold mb-3">
            My <span className="gradient-text">Resume</span>
          </h2>
          <div className="w-20 h-1 gradient-bg rounded-full mx-auto mb-4" />
          <p className="text-muted-foreground max-w-xl mx-auto">
            Take a quick look or download the full PDF.
          </p>
        </motion.div>

        {/* Preview card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="w-full max-w-[380px] mx-auto"
        >
          <ResumeContent />
        </motion.div>

        {/* CTA buttons*/}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-3 mt-6"
        >
          {/* View Resume */}
          <button
            onClick={() => setOpen(true)}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl gradient-bg text-primary-foreground font-semibold shadow-glow hover:shadow-glow-strong hover:scale-105 transition-all"
          >
            <Eye size={18} />
            View Resume
          </button>

          {/* Download Resume  */}
          <a
            href={RESUME_PDF}
            download="Rashik_Timalsina_Resume.pdf"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl border border-border bg-secondary/50 hover:bg-secondary font-semibold transition-colors"
          >
            <ArrowDown size={18} />
            Download Resume
          </a>
        </motion.div>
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
            className="fixed inset-0 z-[120] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setOpen(false)}
          >
            {/* Modal card — stopPropagation prevents backdrop click from firing */}
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl max-h-[90vh] bg-card border border-border rounded-2xl shadow-2xl overflow-hidden flex flex-col"
            >
              {/* Modal header */}
              <div className="flex items-center justify-between px-5 py-3 border-b border-border">
                <h3 className="text-lg font-semibold">
                  Rashik Timalsina — Resume
                </h3>
                <div className="flex items-center gap-2">
                  {/* Download button inside modal */}
                  <a
                    href={RESUME_PDF}
                    download="Rashik_Timalsina_Resume.pdf"
                    className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg gradient-bg text-primary-foreground text-sm font-medium hover:shadow-glow transition-shadow"
                  >
                    <ArrowDown size={16} />
                    Download
                  </a>
                  {/* Close button */}
                  <button
                    onClick={() => setOpen(false)}
                    aria-label="Close modal"
                    className="w-9 h-9 rounded-lg flex items-center justify-center hover:bg-secondary transition-colors"
                  >
                    <X size={18} />
                  </button>
                </div>
              </div>

              {/* Modal body — scrollable if resume is long */}
              <div className="p-6 overflow-auto flex items-start justify-center bg-muted/30">
                <div className="w-full max-w-lg">
                  {/* Shows full resume image in modal — same component, same fallback */}
                  <ResumeContent className="max-h-[70vh]" />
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
