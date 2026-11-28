"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, LucideIcon } from "lucide-react";

interface ResumeCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  buttonText: string;
  onClick: () => void;
  accentColor?: string;
  badge?: string;
}

export function ResumeCard({
  icon: Icon,
  title,
  description,
  buttonText,
  onClick,
  accentColor = "from-primary to-purple-500",
  badge,
}: ResumeCardProps) {
  return (
    <motion.div
      whileHover={{ y: -4, scale: 1.015 }}
      whileTap={{ scale: 0.985 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
      onClick={onClick}
      className="group relative flex flex-col justify-between p-4 md:p-5 rounded-xl border border-white/[0.08] bg-white/[0.03] hover:bg-white/[0.06] hover:border-primary/40 transition-all duration-300 cursor-pointer shadow-lg hover:shadow-primary/10 overflow-hidden"
    >
      {/* Background Subtle Gradient Glow */}
      <div className="absolute -top-12 -right-12 w-24 h-24 bg-primary/10 rounded-full blur-2xl group-hover:bg-primary/20 transition-all duration-500 pointer-events-none" />

      <div>
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-white/[0.05] border border-white/10 flex items-center justify-center text-primary group-hover:scale-110 group-hover:bg-primary/20 group-hover:text-foreground transition-all duration-300 shadow-sm">
              <Icon className="w-5 h-5 transition-transform duration-300 group-hover:rotate-6" />
            </div>
            <h4 className="text-base font-bold text-foreground group-hover:text-primary transition-colors">
              {title}
            </h4>
          </div>
          {badge && (
            <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-primary/15 border border-primary/30 text-primary">
              {badge}
            </span>
          )}
        </div>

        <p className="text-xs text-slate-400 leading-relaxed font-light mb-4">
          {description}
        </p>
      </div>

      <div className="pt-2">
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onClick();
          }}
          className="w-full inline-flex items-center justify-center gap-2 px-3.5 py-2 rounded-lg bg-white/[0.05] hover:bg-gradient-to-r hover:from-primary hover:to-accent text-slate-200 hover:text-foreground border border-white/10 hover:border-transparent text-xs font-semibold tracking-wide transition-all duration-300 shadow-md group/btn"
        >
          <span>{buttonText}</span>
          <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover/btn:translate-x-1" />
        </button>
      </div>
    </motion.div>
  );
}
