"use client";

import React from "react";
import { SpotlightCard } from "@/components/reactbits/SpotlightCard";
import { BounceCard } from "@/components/BounceCard";
import { Award, ExternalLink, ShieldCheck } from "lucide-react";
import { CERTIFICATES } from "@/content/certificates";

export function CertificationsSection() {
  return (
    <section id="certifications" className="space-y-4 scroll-mt-20">
      {/* Section Header */}
      <div className="flex items-center justify-between border-b border-border pb-3">
        <div className="flex items-center gap-3">
          <span className="text-xs font-mono text-muted-foreground">06</span>
          <h2 className="text-xl sm:text-2xl font-bold font-mono uppercase tracking-tight text-foreground">
            Certifications &amp; Credentials
          </h2>
        </div>
        <span className="text-[10px] font-mono text-muted-foreground border border-border px-2 py-0.5 rounded bg-secondary/50 flex items-center gap-1">
          <ShieldCheck className="w-3 h-3 text-muted-foreground" /> VERIFIED RECORDS
        </span>
      </div>

      {CERTIFICATES.length === 0 ? (
        <div className="rounded-xl border border-dashed border-border bg-card p-6 text-center">
          <Award className="mx-auto mb-3 h-5 w-5 text-muted-foreground" />
          <p className="text-xs font-mono text-muted-foreground">
            No verified certificate records are configured yet.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {CERTIFICATES.map((cert, idx) => {
          return (
            <BounceCard key={cert.id} tiltAngle={idx % 2 === 0 ? 0.6 : -0.6}>
              <SpotlightCard className="h-full flex flex-col justify-between p-5 space-y-4 border border-border bg-card">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[9px] font-mono uppercase tracking-widest text-muted-foreground font-bold px-2 py-0.5 rounded border border-border bg-secondary/60">
                      CREDENTIAL
                    </span>
                    <div className="p-1.5 rounded border border-border bg-secondary text-foreground">
                      <Award className="w-3.5 h-3.5" />
                    </div>
                  </div>

                  <div>
                    <h3 className="text-sm font-bold text-foreground font-mono leading-tight">
                      {cert.title}
                    </h3>
                    <p className="text-xs text-muted-foreground font-sans mt-1">
                      {cert.issuer}
                    </p>
                  </div>
                </div>

                <div className="pt-3 border-t border-border space-y-2 font-mono text-[10px]">
                  <div className="flex justify-between text-muted-foreground">
                    <span>Issued: {cert.issuedAt}</span>
                    <span className="font-bold text-foreground">Verified</span>
                  </div>

                  {cert.credentialUrl && (
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full mt-1 py-1.5 rounded border border-border bg-secondary/50 hover:bg-secondary text-foreground font-mono text-[11px] transition-colors flex items-center justify-center gap-1.5 no-underline"
                    >
                      <span>View Credential</span>
                      <ExternalLink className="w-3 h-3 text-muted-foreground" />
                    </a>
                  )}
                </div>
              </SpotlightCard>
            </BounceCard>
          );
        })}
        </div>
      )}
    </section>
  );
}
