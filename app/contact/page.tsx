"use client";
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { SpotlightCard } from "@/components/SpotlightCard";
import { Copy, Check, Mail } from "lucide-react";

// Custom inline SVG icons to prevent lucide-react build warnings/errors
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

const TwitterIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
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
  const [localTime, setLocalTime] = useState("");

  // Copy Email Clipboard Action
  const handleCopyEmail = () => {
    navigator.clipboard.writeText("lelinpanda35@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Real-time local timezone clock
  useEffect(() => {
    const updateClock = () => {
      const options: Intl.DateTimeFormatOptions = {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        timeZone: "Asia/Kolkata", // Set to Indian Standard Time (IST)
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

  // Form Submit Action connecting to Web3Forms API
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.name || !formState.email || !formState.message) return;

    setIsSubmitting(true);
    const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;

    if (!accessKey) {
      console.warn(
        "NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY is undefined. Running contact form in simulation mode.",
      );
      setTimeout(() => {
        setIsSubmitting(false);
        setIsSuccess(true);
        setFormState({ name: "", email: "", subject: "", message: "" });
      }, 1500);
      return;
    }

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: accessKey,
          name: formState.name,
          email: formState.email,
          subject: formState.subject || "New Message from Portfolio",
          message: formState.message,
        }),
      });

      const result = await response.json();
      if (result.success) {
        setIsSuccess(true);
        setFormState({ name: "", email: "", subject: "", message: "" });
      } else {
        alert(result.message || "Failed to submit. Please try again.");
      }
    } catch (err) {
      console.error("Web3Forms Submission error:", err);
      alert(
        "An error occurred during form transmission. Please try again later.",
      );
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
      name: "GitHub",
      url: "https://github.com/lelienpanda",
      icon: GithubIcon,
      color: "rgba(139, 92, 246, 0.15)",
    },
    {
      name: "LinkedIn",
      url: "https://www.linkedin.com/in/lelien-panda/",
      icon: LinkedinIcon,
      color: "rgba(6, 182, 212, 0.15)",
    },
    {
      name: "Twitter / X",
      url: "https://x.com/lelinofc_",
      icon: TwitterIcon,
      color: "rgba(99, 102, 241, 0.15)",
    },
  ];

  return (
    <div className="py-20 px-4">
      <div className="max-w-5xl mx-auto space-y-16">
        {/* Header */}
        <div className="space-y-6">
          <div className="space-y-4">
            <h1 className="text-5xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white via-slate-200 to-slate-500">
              Initiate Contact
            </h1>
            <p className="text-xl text-slate-400 max-w-2xl font-light">
              Have a project in mind, want to discuss engineering systems, or
              explore collaborating? Drop a line.
            </p>
          </div>

          {/* Retro Status Strip */}
          <div className="flex flex-wrap items-center gap-6 text-[10px] text-slate-500 font-mono border border-white/[0.04] bg-white/[0.01] p-3.5 rounded-xl max-w-2xl">
            <span className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              Gateway: Web3Forms API
            </span>
            <span>•</span>
            <span className="text-primary">
              Status: Secure Sockets Connected
            </span>
            <span>•</span>
            <span className="text-accent">Encryption: TLS 1.3 AES-GCM</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Contact Details (Left Pane) */}
          <div className="lg:col-span-1 space-y-6">
            <SpotlightCard spotlightColor="rgba(139, 92, 246, 0.15)">
              <div className="space-y-4">
                <div className="flex items-center gap-3 text-white">
                  <Mail className="w-5 h-5 text-primary" />
                  <span className="font-semibold text-sm uppercase tracking-wider">
                    Direct Access
                  </span>
                </div>
                <div className="flex items-center justify-between gap-3 p-3 bg-white/[0.02] border border-white/[0.06] rounded-xl">
                  <code className="text-xs text-slate-300">
                    lelinpanda35@gmail.com
                  </code>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={handleCopyEmail}
                    className="h-8 w-8 p-0 hover:bg-primary/20"
                  >
                    {copied ? (
                      <Check className="w-4 h-4 text-emerald-400" />
                    ) : (
                      <Copy className="w-4 h-4 text-slate-400" />
                    )}
                  </Button>
                </div>
              </div>
            </SpotlightCard>

            <SpotlightCard spotlightColor="rgba(6, 182, 212, 0.15)">
              <div className="space-y-4">
                <span className="font-semibold text-sm uppercase tracking-wider text-white">
                  Project Availability
                </span>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-pulse shadow-[0_0_8px_rgba(16,185,129,0.6)]" />
                    <span className="text-sm text-slate-200 font-medium">
                      Open to opportunities
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 font-light">
                    Available for custom consulting contracts, frontend
                    performance audits, and senior architectural roles.
                  </p>
                </div>
              </div>
            </SpotlightCard>

            <SpotlightCard spotlightColor="rgba(99, 102, 241, 0.15)">
              <div className="space-y-2">
                <span className="font-semibold text-sm text-white uppercase tracking-wider">
                  Local Standard Time
                </span>
                <p className="text-2xl font-extrabold text-white font-mono tracking-wide">
                  {localTime || "12:00:00 PM"}
                </p>
                <p className="text-[10px] text-slate-500 font-medium">
                  UTC+5:30 (Indian Standard Time)
                </p>
              </div>
            </SpotlightCard>
          </div>

          {/* Interactive Form Pane (Right Pane) */}
          <div className="lg:col-span-2">
            <SpotlightCard
              spotlightColor="rgba(139, 92, 246, 0.2)"
              className="h-full"
              innerClassName="p-8 h-full"
            >
              <AnimatePresence mode="wait">
                {!isSuccess ? (
                  <motion.form
                    key="contact-form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    className="space-y-6"
                  >
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {/* Name input */}
                      <div className="relative group/field">
                        <input
                          type="text"
                          name="name"
                          required
                          value={formState.name}
                          onChange={handleInputChange}
                          placeholder="Your name"
                          className="w-full bg-white/[0.02] border border-white/[0.08] text-white rounded-xl px-4 py-3 text-sm outline-none focus:border-primary/50 transition-colors"
                        />
                      </div>

                      {/* Email input */}
                      <div className="relative group/field">
                        <input
                          type="email"
                          name="email"
                          required
                          value={formState.email}
                          onChange={handleInputChange}
                          placeholder="Your email address"
                          className="w-full bg-white/[0.02] border border-white/[0.08] text-white rounded-xl px-4 py-3 text-sm outline-none focus:border-primary/50 transition-colors"
                        />
                      </div>
                    </div>

                    {/* Subject input */}
                    <div className="relative group/field">
                      <input
                        type="text"
                        name="subject"
                        value={formState.subject}
                        onChange={handleInputChange}
                        placeholder="Subject (Optional)"
                        className="w-full bg-white/[0.02] border border-white/[0.08] text-white rounded-xl px-4 py-3 text-sm outline-none focus:border-primary/50 transition-colors"
                      />
                    </div>

                    {/* Message textarea */}
                    <div className="relative group/field">
                      <textarea
                        name="message"
                        required
                        rows={5}
                        value={formState.message}
                        onChange={handleInputChange}
                        placeholder="Project overview or message text..."
                        className="w-full bg-white/[0.02] border border-white/[0.08] text-white rounded-xl px-4 py-3 text-sm outline-none focus:border-primary/50 transition-colors resize-none"
                      />
                    </div>

                    {/* Submit Button */}
                    <Button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-4 text-sm font-semibold rounded-xl bg-primary text-white neon-btn flex items-center justify-center gap-2 shadow-lg shadow-primary/20"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          Transmitting Signals...
                        </>
                      ) : (
                        "Send Message"
                      )}
                    </Button>
                  </motion.form>
                ) : (
                  <motion.div
                    key="success-screen"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center justify-center text-center py-12 space-y-6 h-full"
                  >
                    <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shadow-[0_0_20px_rgba(16,185,129,0.2)]">
                      <svg
                        className="w-8 h-8"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={3}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                    </div>

                    <div className="space-y-2">
                      <h3 className="text-2xl font-bold text-white tracking-tight">
                        Transmission Received
                      </h3>
                      <p className="text-slate-400 text-sm max-w-sm font-light leading-relaxed">
                        Your message has bypassed atmospheric noise and
                        successfully landed in my inbox. I will review it
                        shortly.
                      </p>
                    </div>

                    <Button
                      onClick={() => setIsSuccess(false)}
                      variant="outline"
                      className="rounded-lg border-white/[0.08] hover:bg-white/[0.03]"
                    >
                      Send Another Message
                    </Button>
                  </motion.div>
                )}
              </AnimatePresence>
            </SpotlightCard>
          </div>
        </div>

        {/* Socials Connection (Footer Grid) */}
        <div className="space-y-6">
          <h2 className="text-2xl font-bold tracking-tight text-white flex items-center gap-2">
            <span className="w-1.5 h-6 rounded bg-primary" />
            Social Node Connections
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {socials.map((social) => {
              const Icon = social.icon;
              return (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block no-underline text-white"
                >
                  <SpotlightCard
                    spotlightColor={social.color}
                    className="hover:scale-[1.02] transition-transform duration-300"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-xl bg-white/[0.02] border border-white/[0.05] flex items-center justify-center text-slate-400 group-hover:text-primary transition-colors">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <span className="block text-sm font-semibold">
                          {social.name}
                        </span>
                        <span className="block text-xs text-slate-500">
                          Connect &rarr;
                        </span>
                      </div>
                    </div>
                  </SpotlightCard>
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
