"use client";

import React from "react";
import { SpotlightCard } from "@/components/reactbits/SpotlightCard";
import { BounceCard } from "@/components/BounceCard";
import { Award, GraduationCap, Code2, ExternalLink, ShieldCheck } from "lucide-react";
import { useResumeModal } from "@/components/ResumeContext";

const REAL_CERTIFICATIONS = [
  {
    id: "cutm-btech",
    title: "B.Tech Computer Science & Engineering",
    issuer: "Centurion University of Technology & Management",
    year: "2023 – 2027",
    status: "Verified (8.83 CGPA)",
    category: "ACADEMIC DEGREE",
    icon: GraduationCap,
    credentialUrl: undefined,
  },
  {
    id: "codsoft-internship",
    title: "Web Developer Internship Certification",
    issuer: "CodSoft Software Engineering",
    year: "2025",
    status: "Completed",
    category: "SOFTWARE INTERNSHIP",
    icon: Award,
    credentialUrl: undefined,
  },
  {
    id: "fullstack-systems",
    title: "Enterprise Full-Stack Systems Architecture",
    issuer: "CUTM Technical Engineering Curriculum",
    year: "2024",
    status: "Certified Stack",
    category: "SYSTEMS & BACKEND",
    icon: Code2,
    credentialUrl: undefined,
  },
];

export function CertificationsSection() {
  const { openResumeModal } = useResumeModal();

  return (
    <section id="certifications" className="space-y-4 scroll-mt-20">
      {/* Section Header */}
      <div className="flex items-center justify-between border-b border-neutral-800 dark:border-neutral-800 border-neutral-200 pb-3">
        <div className="flex items-center gap-3">
          <span className="text-xs font-mono text-neutral-500">06</span>
          <h2 className="text-xl sm:text-2xl font-bold font-mono uppercase tracking-tight text-white dark:text-white text-neutral-900">
            Certifications &amp; Credentials
          </h2>
        </div>
        <span className="text-[10px] font-mono text-neutral-400 dark:text-neutral-400 border border-neutral-800 dark:border-neutral-800 border-neutral-300 px-2 py-0.5 rounded bg-neutral-900/50 dark:bg-neutral-900/50 bg-neutral-100 flex items-center gap-1">
          <ShieldCheck className="w-3 h-3 text-neutral-400" /> VERIFIED
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {REAL_CERTIFICATIONS.map((cert, idx) => {
          const Icon = cert.icon;
          return (
            <BounceCard key={cert.id} tiltAngle={idx % 2 === 0 ? 0.6 : -0.6}>
              <SpotlightCard className="h-full flex flex-col justify-between p-5 space-y-4 border border-neutral-800 dark:border-neutral-800 border-neutral-200 bg-neutral-950/80 dark:bg-neutral-950/80 bg-white">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[9px] font-mono uppercase tracking-widest text-neutral-500 font-bold px-2 py-0.5 rounded border border-neutral-800 dark:border-neutral-800 border-neutral-200 bg-neutral-900/60 dark:bg-neutral-900/60 bg-neutral-100">
                      {cert.category}
                    </span>
                    <div className="p-1.5 rounded border border-neutral-800 dark:border-neutral-800 border-neutral-200 bg-neutral-900 dark:bg-neutral-900 bg-neutral-100 text-neutral-300 dark:text-neutral-300 text-neutral-800">
                      <Icon className="w-3.5 h-3.5" />
                    </div>
                  </div>

                  <div>
                    <h3 className="text-sm font-bold text-white dark:text-white text-neutral-900 font-mono leading-tight">
                      {cert.title}
                    </h3>
                    <p className="text-xs text-neutral-400 dark:text-neutral-400 text-neutral-600 font-sans mt-1">
                      {cert.issuer}
                    </p>
                  </div>
                </div>

                <div className="pt-3 border-t border-neutral-800 dark:border-neutral-800 border-neutral-200 space-y-2 font-mono text-[10px]">
                  <div className="flex justify-between text-neutral-500">
                    <span>Issued: {cert.year}</span>
                    <span className="font-bold text-white dark:text-white text-neutral-900">{cert.status}</span>
                  </div>

                  <button
                    onClick={openResumeModal}
                    className="w-full mt-1 py-1.5 rounded border border-neutral-800 dark:border-neutral-800 border-neutral-200 bg-neutral-900/50 dark:bg-neutral-900/50 bg-neutral-100 hover:bg-neutral-800 dark:hover:bg-neutral-800 hover:bg-neutral-200 text-neutral-300 dark:text-neutral-300 text-neutral-800 font-mono text-[11px] transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <span>View Academic Record</span>
                    <ExternalLink className="w-3 h-3 text-neutral-400" />
                  </button>
                </div>
              </SpotlightCard>
            </BounceCard>
          );
        })}
      </div>
    </section>
  );
}
