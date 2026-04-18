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
    `w-full px-4 py-3 rounded-xl bg-secondary/50 border text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 transition-all ${
      errors[field]
        ? "border-destructive/60 focus:ring-destructive/30"
        : "border-border focus:border-primary/50 focus:ring-primary/20"
    }`;

  return (
    <section id="contact" className="min-h-screen flex items-center ">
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
            Let's <span className="gradient-text">Work Together</span>
          </h2>
          <div className="w-20 h-1 gradient-bg rounded-full mx-auto mb-4" />
        </motion.div>

        {/* Two-column layout: contact info left, form right */}
        <div className="grid lg:grid-cols-2 gap-10">
          {/* ── Left column: contact info ── */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-2xl sm:text-3xl font-bold mb-4">
              Have a project in mind?
            </h3>
            <p className="text-muted-foreground mb-8 leading-relaxed">
              I'd love to help bring it to life. Whether you need a complete
              product, a redesign, or technical consulting — let's chat.
            </p>

            <div className="space-y-4 mb-8">
              {/* Email — clickable mailto link */}
              <a
                href="mailto:rashiktimalsina505@gmail.com"
                className="flex items-center gap-4 p-4 rounded-2xl bg-secondary/50 border border-border hover:border-primary/40 transition-colors group"
              >
                <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                  <Mail size={18} />
                </div>
                <div className="min-w-0">
                  <div className="text-xs text-muted-foreground">Email</div>
                  {/* truncate prevents long email from overflowing on small screens */}
                  <div className="font-medium truncate">
                    rashiktimalsina505@gmail.com
                  </div>
                </div>
              </a>

              {/* Location — not clickable, just informational */}
              <div className="flex items-center gap-4 p-4 rounded-2xl bg-secondary/50 border border-border">
                <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                  <MapPin size={18} />
                </div>
                <div>
                  <div className="text-xs text-muted-foreground">Location</div>
                  <div className="font-medium">Kathmandu, Nepal</div>
                </div>
              </div>

              {/* LinkedIn — update href with your real profile URL */}
              <a
                href="https://www.linkedin.com/in/rashik-timalsina-2757482a5/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 rounded-2xl bg-secondary/50 border border-border hover:border-primary/40 transition-colors group"
              >
                <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                  <Linkedin size={18} />
                </div>
                <div>
                  <div className="text-xs text-muted-foreground">LinkedIn</div>
                  <div className="font-medium">/in/rashiktimalsina</div>
                </div>
              </a>
            </div>

            {/* Response time badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/50 border border-border text-sm">
              <Clock size={14} className="text-green-500" />
              <span className="text-muted-foreground">
                Typically responds within
              </span>
              <span className="font-semibold">24 hours</span>
            </div>
          </motion.div>

          {/* ── Right column: contact form ── */}
          {/* CHANGED: removed `glass-strong` — now bg-secondary/30 with real border */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-secondary/30 border border-border rounded-2xl p-6 sm:p-8 space-y-4"
            noValidate // disables browser's built-in validation UI — we handle it ourselves
          >
            {/* Name field */}
            <div>
              <label htmlFor="name" className="block text-sm font-medium mb-2">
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
                <p className="text-xs text-destructive mt-1.5">{errors.name}</p>
              )}
            </div>

            {/* Email field */}
            <div>
              <label htmlFor="email" className="block text-sm font-medium mb-2">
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
                <p className="text-xs text-destructive mt-1.5">
                  {errors.email}
                </p>
              )}
            </div>

            {/* Subject field — optional, no validation */}
            <div>
              <label
                htmlFor="subject"
                className="block text-sm font-medium mb-2"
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
            <div>
              <label
                htmlFor="message"
                className="block text-sm font-medium mb-2"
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
                placeholder="Tell me about your project..."
              />
              {errors.message && (
                <p className="text-xs text-destructive mt-1.5">
                  {errors.message}
                </p>
              )}
            </div>

            {/* Submit button */}
            {/* disabled during loading to prevent double submits */}
            <button
              type="submit"
              disabled={status === "loading"}
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl gradient-bg text-primary-foreground font-semibold shadow-glow hover:shadow-glow-strong transition-all disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {status === "loading" ? (
                <>
                  {/* Spinner ring — border-t creates the spinning arc */}
                  <span className="w-4 h-4 border-2 border-primary-foreground/40 border-t-primary-foreground rounded-full animate-spin" />
                  Sending...
                </>
              ) : (
                <>
                  <Send size={16} />
                  Send Message
                </>
              )}
            </button>

            {/* Success feedback */}
            {status === "success" && (
              <div className="flex items-center gap-2 p-3 rounded-xl bg-green-500/10 border border-green-500/30 text-green-600 dark:text-green-400 text-sm">
                <CheckCircle2 size={16} />
                Message sent! I'll get back to you within 24 hours.
              </div>
            )}

            {/* Error feedback */}
            {status === "error" && (
              <div className="flex items-center gap-2 p-3 rounded-xl bg-destructive/10 border border-destructive/30 text-destructive text-sm">
                <AlertCircle size={16} />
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
