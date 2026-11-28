"use client";

import React from "react";
import { motion, HTMLMotionProps } from "framer-motion";

interface BounceCardProps extends HTMLMotionProps<"div"> {
  children: React.ReactNode;
  className?: string;
  tiltAngle?: number;
}

export function BounceCard({
  children,
  className = "",
  tiltAngle = 0.6,
  ...props
}: BounceCardProps) {
  return (
    <motion.div
      data-bounce-card="true"
      whileHover={{
        y: -4,
        scale: 1.01,
        rotateZ: tiltAngle,
      }}
      transition={{
        type: "spring",
        stiffness: 350,
        damping: 25,
      }}
      className={`transition-colors duration-200 ${className}`}
      {...props}
    >
      {children}
    </motion.div>
  );
}
