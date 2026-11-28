"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Copy, Check, Mail, BookOpen } from "lucide-react";
import { SOCIAL_CONFIG } from "@/config/social";

const GithubIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const LinkedinIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" rx="1" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

export default function ContactPage() {
  const [copied, setCopied] = useState(false);
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [localTime, setLocalTime] = useState("");

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(SOCIAL_CONFIG.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  useEffect(() => {
    const updateClock = () => {
      const options: Intl.DateTimeFormatOptions = {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        timeZone: "Asia/Kolkata",
        hour12: true,
      };
      setLocalTime(
        new Intl.DateTimeFormat("en-US", options).format(new Date()),
      );
    };
    updateClock();
    const interval = setInterval(updateClock, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.name || !formState.email || !formState.message) return;

    setIsSubmitting(true);
    setErrorMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formState),
      });

      const result = await response.json();
      if (response.ok && result.success) {
        setIsSuccess(true);
        setFormState({ name: "", email: "", subject: "", message: "" });
      } else {
        setErrorMessage(result.error || "Failed to submit. Please try again.");
      }
    } catch (err) {
      console.error("Contact submission error:", err);
      setErrorMessage("An error occurred during form transmission. Please try again later.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
  };

  const socials = [
    {
      name: `GitHub (@${SOCIAL_CONFIG.github.username})`,
      url: SOCIAL_CONFIG.github.url,
      icon: GithubIcon,
    },
    {
      name: "LinkedIn Profile",
      url: SOCIAL_CONFIG.linkedin.url,
      icon: LinkedinIcon,
    },
    {
      name: "Hashnode Blog",
      url: SOCIAL_CONFIG.hashnode.url,
      icon: BookOpen,
    },
    {
      name: "Email",
      url: `mailto:${SOCIAL_CONFIG.email}`,
      icon: Mail,
    },
  ];

  return (
    <div className="py-12 md:py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto space-y-12">
        {/* Header */}
        <div className="space-y-4">
          <div className="space-y-2">
            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-foreground">
              Initiate Contact
            </h1>
            <p className="text-base sm:text-lg text-muted-foreground max-w-2xl font-sans font-light">
              Have a project in mind, want to discuss software engineering, or explore opportunities? Send a message.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-[10px] text-muted-foreground font-tech border border-border bg-muted/30 p-3 rounded-lg max-w-2xl">
            <span className="flex items-center gap-1.5 font-medium text-emerald-600 dark:text-emerald-400">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              Direct Message Channel Active
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Pane: Info */}
          <div className="lg:col-span-1 space-y-4">
            <div className="p-5 rounded-xl border border-border bg-card space-y-3 font-tech">
              <div className="flex items-center gap-2 text-foreground font-bold text-xs">
                <Mail className="w-4 h-4 text-muted-foreground" />
                <span>Direct Email</span>
              </div>
              <div className="flex items-center justify-between gap-2 p-2.5 bg-muted/40 border border-border rounded-lg">
                <code className="text-xs text-foreground truncate">
                  {SOCIAL_CONFIG.email}
                </code>
                <button
                  onClick={handleCopyEmail}
                  className="p-1 rounded bg-card hover:bg-border text-foreground transition-colors cursor-pointer"
                  title="Copy Email"
                >
                  {copied ? (
                    <Check className="w-3.5 h-3.5 text-emerald-500" />
                  ) : (
                    <Copy className="w-3.5 h-3.5 text-muted-foreground" />
                  )}
                </button>
              </div>
            </div>

            <div className="p-5 rounded-xl border border-border bg-card space-y-2">
              <span className="font-tech font-bold text-xs uppercase tracking-wider text-muted-foreground block">
                Availability
              </span>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                <span className="text-xs text-foreground font-bold font-tech">
                  Open for opportunities
                </span>
              </div>
              <p className="text-xs text-muted-foreground font-sans font-light">
                Available for full-time software engineering roles and production projects.
              </p>
            </div>

            <div className="p-5 rounded-xl border border-border bg-card space-y-1 font-tech">
              <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground block">
                Local Time
              </span>
              <p className="text-2xl font-bold text-foreground tracking-wide">
                {localTime || "12:00:00 PM"}
              </p>
              <p className="text-[10px] text-muted-foreground">
                UTC+5:30 (Indian Standard Time)
              </p>
            </div>
          </div>

          {/* Right Pane: Form */}
          <div className="lg:col-span-2">
            <div className="p-6 sm:p-8 rounded-xl border border-border bg-card">
              <AnimatePresence mode="wait">
                {!isSuccess ? (
                  <form onSubmit={handleSubmit} className="space-y-4 font-sans">
                    {errorMessage && (
                      <p role="alert" className="rounded-lg border border-destructive/40 bg-destructive/10 px-3 py-2 text-xs text-destructive">
                        {errorMessage}
                      </p>
                    )}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <input
                          type="text"
                          name="name"
                          required
                          value={formState.name}
                          onChange={handleInputChange}
                          placeholder="Your Name"
                          className="w-full bg-muted/40 border border-border text-foreground rounded-lg px-3.5 py-2.5 text-xs outline-none focus:border-foreground/50 transition-colors font-tech"
                        />
                      </div>

                      <div>
                        <input
                          type="email"
                          name="email"
                          required
                          value={formState.email}
                          onChange={handleInputChange}
                          placeholder="Your Email"
                          className="w-full bg-muted/40 border border-border text-foreground rounded-lg px-3.5 py-2.5 text-xs outline-none focus:border-foreground/50 transition-colors font-tech"
                        />
                      </div>
                    </div>

                    <div>
                      <input
                        type="text"
                        name="subject"
                        value={formState.subject}
                        onChange={handleInputChange}
                        placeholder="Subject (Optional)"
                        className="w-full bg-muted/40 border border-border text-foreground rounded-lg px-3.5 py-2.5 text-xs outline-none focus:border-foreground/50 transition-colors font-tech"
                      />
                    </div>

                    <div>
                      <textarea
                        name="message"
                        required
                        rows={5}
                        value={formState.message}
                        onChange={handleInputChange}
                        placeholder="Message details..."
                        className="w-full bg-muted/40 border border-border text-foreground rounded-lg px-3.5 py-2.5 text-xs outline-none focus:border-foreground/50 transition-colors resize-none font-sans font-light"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-2.5 text-xs font-bold font-tech rounded-lg border border-foreground bg-foreground text-background hover:opacity-90 transition-all flex items-center justify-center gap-2 cursor-pointer"
                    >
                      {isSubmitting ? "Sending Message..." : "Send Message"}
                    </button>
                  </form>
                ) : (
                  <div className="text-center py-10 space-y-4">
                    <div className="w-12 h-12 rounded-full border border-border bg-muted flex items-center justify-center text-foreground mx-auto">
                      <Check className="w-6 h-6 text-emerald-500" />
                    </div>
                    <div className="space-y-1">
                      <h3 className="text-lg font-bold text-foreground">Message Received</h3>
                      <p className="text-xs text-muted-foreground">Thank you for reaching out. I will respond to your email shortly.</p>
                    </div>
                    <button
                      onClick={() => setIsSuccess(false)}
                      className="px-4 py-2 rounded-lg border border-border bg-muted text-foreground text-xs font-tech font-bold cursor-pointer"
                    >
                      Send Another Message
                    </button>
                  </div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Social Links */}
        <div className="space-y-4 pt-4 border-t border-border">
          <h2 className="text-xl font-bold text-foreground font-sans">
            Connect & Profiles
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 font-tech">
            {socials.map((social) => {
              const Icon = social.icon;
              return (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 rounded-xl border border-border bg-card hover:border-foreground/40 transition-colors flex items-center gap-3 no-underline text-foreground"
                >
                  <div className="p-2 rounded border border-border bg-muted text-foreground">
                    <Icon className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="block text-xs font-bold">{social.name}</span>
                    <span className="block text-[10px] text-muted-foreground">Visit Profile &rarr;</span>
                  </div>
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
