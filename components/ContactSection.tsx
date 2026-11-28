"use client";

import React, { useState } from "react";
import { SOCIAL_CONFIG } from "@/config/social";
import { SpotlightCard } from "@/components/reactbits/SpotlightCard";
import { GithubIcon, LinkedinIcon } from "@/components/icons";
import { Mail, Send, CheckCircle2, AlertCircle, ArrowUpRight, BookOpen } from "lucide-react";

export function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    setErrorMessage("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        setStatus("success");
        setFormData({ name: "", email: "", subject: "", message: "" });
      } else {
        setStatus("error");
        setErrorMessage(data.error || "Something went wrong. Please try again.");
      }
    } catch (err) {
      console.error("Contact form error:", err);
      setStatus("error");
      setErrorMessage("Network error. Please check your connection and try again.");
    }
  };

  return (
    <section id="contact" className="space-y-6 scroll-mt-20">
      {/* Section Header */}
      <div className="flex items-center justify-between border-b border-border pb-3">
        <div className="flex items-center gap-3">
          <span className="text-xs font-mono text-muted-foreground dark:text-muted-foreground">07</span>
          <h2 className="text-xl sm:text-2xl font-bold font-mono uppercase tracking-tight text-foreground">
            Contact
          </h2>
        </div>
        <span className="text-[10px] font-mono text-muted-foreground border border-border px-2 py-0.5 rounded bg-secondary/50">
          [RESPONSE: ~24h]
        </span>
      </div>

      <SpotlightCard className="p-6 sm:p-8 space-y-6">
        <div className="space-y-2">
          <h3 className="text-2xl sm:text-3xl font-extrabold font-mono tracking-tight text-foreground">
            Let&apos;s build something useful.
          </h3>
          <p className="text-xs sm:text-sm text-muted-foreground font-sans leading-relaxed max-w-2xl font-light">
            Have a project in mind, a backend architecture query, or an open engineering role? Send a message directly or connect via my social links below.
          </p>
        </div>

        {status === "success" ? (
          <div className="p-6 rounded-xl border border-border bg-secondary/70 text-center space-y-3 font-mono animate-fade-in">
            <div className="w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center mx-auto font-bold">
              <CheckCircle2 className="w-5 h-5 text-black" />
            </div>
            <h4 className="text-base font-bold text-foreground">
              Message received. I&apos;ll get back to you soon.
            </h4>
            <p className="text-xs text-muted-foreground">
              Thank you for reaching out. A confirmation record has been logged.
            </p>
            <button
              onClick={() => setStatus("idle")}
              className="mt-2 text-xs font-mono underline text-muted-foreground hover:text-foreground dark:hover:text-foreground hover:text-black cursor-pointer transition-colors"
            >
              Send another message
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 font-mono">
            {status === "error" && (
              <div className="p-3.5 rounded-lg border border-red-900/50 bg-red-950/30 text-red-400 text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{errorMessage}</span>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label htmlFor="contact-name" className="text-[11px] uppercase tracking-wider text-muted-foreground font-semibold block">
                  Name <span className="text-foreground">*</span>
                </label>
                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Alex Rivera"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-border bg-secondary/60 text-foreground text-xs placeholder:text-muted-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="contact-email" className="text-[11px] uppercase tracking-wider text-muted-foreground font-semibold block">
                  Email <span className="text-foreground">*</span>
                </label>
                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="alex@company.com"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-border bg-secondary/60 text-foreground text-xs placeholder:text-muted-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="contact-subject" className="text-[11px] uppercase tracking-wider text-muted-foreground font-semibold block">
                Subject
              </label>
              <input
                id="contact-subject"
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                placeholder="Software Engineering Collaboration / Inquiry"
                className="w-full px-3.5 py-2.5 rounded-lg border border-border bg-secondary/60 text-foreground text-xs placeholder:text-muted-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="contact-message" className="text-[11px] uppercase tracking-wider text-muted-foreground font-semibold block">
                Message <span className="text-foreground">*</span>
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                required
                value={formData.message}
                onChange={handleChange}
                placeholder="Write your message here..."
                className="w-full px-3.5 py-2.5 rounded-lg border border-border bg-secondary/60 text-foreground text-xs placeholder:text-muted-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors resize-y"
              />
            </div>

            <button
              type="submit"
              disabled={status === "submitting"}
              className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-lg bg-primary text-primary-foreground hover:bg-accent/90 text-xs font-mono font-bold transition-all disabled:opacity-50 cursor-pointer shadow-sm"
            >
              {status === "submitting" ? (
                <>
                  <span className="w-3.5 h-3.5 border-2 border-black dark:border-black border-white border-t-transparent rounded-full animate-spin" />
                  <span>Sending Message...</span>
                </>
              ) : (
                <>
                  <Send className="w-3.5 h-3.5" />
                  <span>Send Message</span>
                </>
              )}
            </button>
          </form>
        )}

        {/* Minimal Alternatives Row */}
        <div className="pt-6 border-t border-border space-y-3 font-mono">
          <span className="text-[10px] uppercase tracking-wider text-muted-foreground font-bold block">
            Direct Contact Alternatives
          </span>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            <a
              href={SOCIAL_CONFIG.github.url}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-lg border border-border bg-secondary/50 hover:bg-secondary transition-all flex items-center justify-between no-underline group text-xs text-foreground"
            >
              <div className="flex items-center gap-2">
                <GithubIcon className="w-3.5 h-3.5 text-muted-foreground group-hover:text-primary" />
                <span className="font-semibold group-hover:underline">GitHub</span>
              </div>
              <ArrowUpRight className="w-3.5 h-3.5 text-muted-foreground group-hover:text-foreground" />
            </a>

            <a
              href={SOCIAL_CONFIG.linkedin.url}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-lg border border-border bg-secondary/50 hover:bg-secondary transition-all flex items-center justify-between no-underline group text-xs text-foreground"
            >
              <div className="flex items-center gap-2">
                <LinkedinIcon className="w-3.5 h-3.5 text-muted-foreground group-hover:text-primary" />
                <span className="font-semibold group-hover:underline">LinkedIn</span>
              </div>
              <ArrowUpRight className="w-3.5 h-3.5 text-muted-foreground group-hover:text-foreground" />
            </a>

            <a
              href={`mailto:${SOCIAL_CONFIG.email}`}
              className="p-3 rounded-lg border border-border bg-secondary/50 hover:bg-secondary transition-all flex items-center justify-between no-underline group text-xs text-foreground"
            >
              <div className="flex items-center gap-2 truncate">
                <Mail className="w-3.5 h-3.5 text-muted-foreground group-hover:text-primary shrink-0" />
                <span className="font-semibold group-hover:underline truncate">Email</span>
              </div>
              <ArrowUpRight className="w-3.5 h-3.5 text-muted-foreground group-hover:text-foreground shrink-0" />
            </a>

            <a
              href={SOCIAL_CONFIG.hashnode.url}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-lg border border-border bg-secondary/50 hover:bg-secondary transition-all flex items-center justify-between no-underline group text-xs text-foreground"
            >
              <div className="flex items-center gap-2">
                <BookOpen className="w-3.5 h-3.5 text-muted-foreground group-hover:text-primary" />
                <span className="font-semibold group-hover:underline">Hashnode</span>
              </div>
              <ArrowUpRight className="w-3.5 h-3.5 text-muted-foreground group-hover:text-foreground" />
            </a>
          </div>
        </div>
      </SpotlightCard>
    </section>
  );
}
