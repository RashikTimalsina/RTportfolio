import { useState } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  MapPin,
  Linkedin,
  Clock,
  Send,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";

type Status = "idle" | "loading" | "success" | "error";

const FORMSPREE_ENDPOINT = "https://formspree.io/f/xzzevwwo";

const Contact = () => {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});

  // ── Client-side validation ──
  const validate = (data: FormData) => {
    const e: Record<string, string> = {};
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const message = String(data.get("message") || "").trim();
    if (!name) e.name = "Name is required";
    else if (name.length > 100) e.name = "Name too long";
    if (!email) e.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      e.email = "Invalid email";
    if (!message) e.message = "Message is required";
    else if (message.length > 1000)
      e.message = "Message too long (max 1000 chars)";
    return e;
  };

  // ── Form submission handler ──
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault(); 
    const data = new FormData(e.currentTarget);
    const found = validate(data);
    setErrors(found);
    if (Object.keys(found).length) return; 

    setStatus("loading");
    try {
      // Sends form data to Formspree as JSON
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });
      if (!res.ok) throw new Error("Formspree returned an error");
      setStatus("success");
      (e.target as HTMLFormElement).reset(); // clears the form fields
      setTimeout(() => setStatus("idle"), 5000); // hides success msg after 5s
    } catch {
      setStatus("error");
      setTimeout(() => setStatus("idle"), 5000);
    }
  };
  const inputClass = (field: string) =>
    `w-full px-3.5 py-[13px] lg:py-3 rounded-[8px] bg-background border text-base text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 transition-colors ${
      errors[field]
        ? "border-destructive focus:ring-destructive/30"
        : "border-border-strong focus:border-primary focus:ring-primary/20"
    }`;

  // Contact rows: icon cards on mobile, label/value rows on desktop
  const rowClass =
    "flex items-center gap-3.5 p-3.5 rounded-xl border border-border bg-card lg:p-0 lg:py-4 lg:rounded-none lg:border-0 lg:border-b lg:bg-transparent";
  const iconClass =
    "lg:hidden w-10 h-10 shrink-0 rounded-[10px] bg-background flex items-center justify-center text-primary-text";
  const textClass =
    "min-w-0 flex-1 lg:flex lg:flex-wrap lg:items-baseline lg:justify-between lg:gap-x-4 lg:gap-y-1";
  const labelClass = "block text-xs lg:text-[15px] text-muted-foreground";
  const valueClass =
    "block font-semibold text-[15px] lg:text-base truncate lg:whitespace-normal lg:break-all";

  return (
    <section
      id="contact"
      // md+: one screen minus the navbar and the 72px footer, so both fit together; content centred vertically
      className="md:min-h-[calc(100svh-var(--nav-h)-72px)] md:flex md:flex-col md:justify-center scroll-mt-[69px] md:scroll-mt-[73px]"
    >
      <div className="w-full max-w-[1200px] mx-auto px-5 md:px-[clamp(20px,4vw,48px)]">
        <div className="border-t border-border py-14 lg:py-14 grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:gap-20">
          {/* ── Left column: heading, intro, contact info ── */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center lg:text-left"
          >
            <h2 className="mb-3 lg:mb-4 font-extrabold lg:whitespace-nowrap text-[34px] lg:text-[clamp(36px,4vw,48px)] leading-[1.1] lg:leading-[1.05] tracking-[-0.04em]">
              Let's Work Together
            </h2>
            <p className="mb-7 lg:mb-8 max-w-[440px] mx-auto lg:mx-0 text-[15px] lg:text-base text-muted-foreground">
              I'm looking for backend or full stack internships. If you have a
              role, a question, or just want to say hi, send me a message.
            </p>

            <div className="flex flex-col gap-2.5 mb-4 lg:mb-0 lg:gap-0 lg:border-t lg:border-border text-left">
              {/* Email - clickable mailto link */}
              <a
                href="mailto:rashiktimalsina505@gmail.com"
                className={`${rowClass} text-foreground hover:border-border-strong transition-colors`}
              >
                <span aria-hidden="true" className={iconClass}>
                  <Mail size={18} />
                </span>
                <span className={textClass}>
                  <span className={labelClass}>Email</span>
                  <span className={valueClass}>
                    rashiktimalsina505@gmail.com
                  </span>
                </span>
              </a>

              {/* Location - not clickable, just informational */}
              <div className={rowClass}>
                <span aria-hidden="true" className={iconClass}>
                  <MapPin size={18} />
                </span>
                <span className={textClass}>
                  <span className={labelClass}>Location</span>
                  <span className={valueClass}>Kathmandu, Nepal</span>
                </span>
              </div>

              {/* LinkedIn */}
              <a
                href="https://www.linkedin.com/in/rashik-timalsina-2757482a5/"
                target="_blank"
                rel="noopener noreferrer"
                className={`${rowClass} text-foreground hover:border-border-strong transition-colors`}
              >
                <span aria-hidden="true" className={iconClass}>
                  <Linkedin size={18} />
                </span>
                <span className={textClass}>
                  <span className={labelClass}>LinkedIn</span>
                  <span className={valueClass}>Rashik Timalsina ↗</span>
                </span>
              </a>
            </div>

            {/* Response time: pill on mobile, plain line on desktop */}
            <p className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full border border-border bg-card text-sm text-muted-foreground lg:flex lg:mt-5 lg:p-0 lg:rounded-none lg:border-0 lg:bg-transparent lg:text-[15px]">
              <Clock size={15} aria-hidden="true" className="text-success" />
              <span>
                Typically responds within{" "}
                <strong className="font-semibold text-foreground">
                  24 hours
                </strong>
              </span>
            </p>
          </motion.div>

          {/* ── Right column: contact form ── */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="grid gap-4 md:grid-cols-2 self-start p-5 lg:p-7 rounded-[14px] lg:rounded-2xl border border-border bg-card"
            noValidate // disables browser's built-in validation UI - we handle it ourselves
          >
            {/* Name field */}
            <div>
              <label
                htmlFor="name"
                className="block mb-1.5 text-[15px] font-semibold"
              >
                Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                maxLength={100}
                className={inputClass("name")}
                placeholder="Your name"
              />
              {/* Inline error message shown below field if validation fails */}
              {errors.name && (
                <p className="text-sm text-destructive mt-1.5">{errors.name}</p>
              )}
            </div>

            {/* Email field */}
            <div>
              <label
                htmlFor="email"
                className="block mb-1.5 text-[15px] font-semibold"
              >
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                maxLength={255}
                className={inputClass("email")}
                placeholder="you@example.com"
              />
              {errors.email && (
                <p className="text-sm text-destructive mt-1.5">
                  {errors.email}
                </p>
              )}
            </div>

            {/* Subject field - optional, no validation */}
            <div className="md:col-span-2">
              <label
                htmlFor="subject"
                className="block mb-1.5 text-[15px] font-semibold"
              >
                Subject
              </label>
              <input
                id="subject"
                name="subject"
                type="text"
                maxLength={150}
                className={inputClass("subject")}
                placeholder="What's this about?"
              />
            </div>

            {/* Message textarea */}
            <div className="md:col-span-2">
              <label
                htmlFor="message"
                className="block mb-1.5 text-[15px] font-semibold"
              >
                Message
              </label>
              {/* resize-none prevents user from resizing the textarea manually */}
              <textarea
                id="message"
                name="message"
                rows={5}
                maxLength={1000}
                className={`${inputClass("message")} resize-none`}
                placeholder="Write your message here"
              />
              {errors.message && (
                <p className="text-sm text-destructive mt-1.5">
                  {errors.message}
                </p>
              )}
            </div>

            {/* Submit button */}
            {/* disabled during loading to prevent double submits */}
            <button
              type="submit"
              disabled={status === "loading"}
              className="md:col-span-2 w-full inline-flex items-center justify-center gap-2 px-5 py-[15px] rounded-[10px] bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {status === "loading" ? (
                <>
                  {/* Spinner ring - border-t creates the spinning arc */}
                  <span className="w-4 h-4 border-2 border-primary-foreground/40 border-t-primary-foreground rounded-full animate-spin" />
                  Sending...
                </>
              ) : (
                <>
                  <Send size={16} aria-hidden="true" />
                  Send Message
                </>
              )}
            </button>

            {/* Success feedback */}
            {status === "success" && (
              <div className="md:col-span-2 flex items-center gap-2 p-3 rounded-[10px] bg-green-500/10 border border-green-500/30 text-green-700 dark:text-green-400 text-sm">
                <CheckCircle2 size={16} aria-hidden="true" />
                Message sent! I'll get back to you within 24 hours.
              </div>
            )}

            {/* Error feedback */}
            {status === "error" && (
              <div className="md:col-span-2 flex items-center gap-2 p-3 rounded-[10px] bg-destructive/10 border border-destructive/30 text-destructive text-sm">
                <AlertCircle size={16} aria-hidden="true" />
                Something went wrong. Please email me directly.
              </div>
            )}
          </motion.form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
