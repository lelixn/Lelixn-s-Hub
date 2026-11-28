import Link from "next/link";
import { RESUME_DATA } from "@/config/resumeData";
import { CERTIFICATES } from "@/content/certificates";
import {
  Download,
  ExternalLink,
  FileText,
  Briefcase,
  GraduationCap,
  Award,
  Code2,
  Medal,
} from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Resume — Lelien Panda",
  description:
    "Resume, credentials, experience, education, and certificates of Lelien Panda — Full Stack Developer.",
};

export default function ResumePage() {
  const { personal, skills, experience, education, projects } = RESUME_DATA;

  return (
    <div className="py-12 md:py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto space-y-12">

        {/* Header */}
        <header className="space-y-4">
          <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-muted-foreground">
            Resume
          </p>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-foreground font-mono uppercase">
            Resume &amp; Credentials
          </h1>
          <p className="text-sm sm:text-base text-muted-foreground font-sans font-light max-w-2xl leading-relaxed">
            A structured view of experience, education, skills, and certificates. Download the
            verified PDF for ATS-friendly review.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href={personal.resumePdfPath}
              download="Lelien_Panda_Resume.pdf"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-primary bg-primary text-primary-foreground hover:bg-accent/90 text-xs font-mono font-bold transition-colors no-underline"
            >
              <Download className="w-4 h-4" />
              <span>Download PDF</span>
            </a>
            <a
              href={personal.resumePdfPath}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-border bg-secondary/60 hover:bg-secondary text-foreground text-xs font-mono font-bold transition-colors no-underline"
            >
              <ExternalLink className="w-4 h-4 text-muted-foreground" />
              <span>Open PDF</span>
            </a>
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-border bg-card hover:bg-secondary text-foreground text-xs font-mono font-bold transition-colors no-underline"
            >
              <FileText className="w-4 h-4 text-muted-foreground" />
              <span>View Projects</span>
            </Link>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

          {/* ── LEFT COLUMN ──────────────────────────────────── */}
          <div className="lg:col-span-7 space-y-10">

            {/* Experience */}
            <section className="space-y-4">
              <div className="flex items-center gap-3 border-b border-border pb-3">
                <span className="text-xs font-mono text-muted-foreground">01</span>
                <h2 className="text-xl font-bold font-mono text-foreground uppercase tracking-tight">
                  Experience
                </h2>
              </div>

              <div className="space-y-4">
                {experience.map((exp) => (
                  <div
                    key={`${exp.role}-${exp.company}`}
                    className="p-5 rounded-xl border border-border bg-card space-y-3"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2">
                      <div className="space-y-0.5">
                        <p className="text-sm font-bold text-foreground font-mono">
                          {exp.role}{" "}
                          <span className="text-muted-foreground font-normal">@ {exp.company}</span>
                        </p>
                        <p className="text-xs font-mono text-muted-foreground">{exp.location}</p>
                      </div>
                      <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-border bg-secondary text-xs font-mono text-muted-foreground w-fit">
                        <Briefcase className="w-3.5 h-3.5 text-muted-foreground" />
                        <span>{exp.period}</span>
                      </span>
                    </div>

                    <ul className="space-y-2 text-xs text-muted-foreground font-sans leading-relaxed">
                      {exp.highlights.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            {/* Education */}
            <section className="space-y-4">
              <div className="flex items-center gap-3 border-b border-border pb-3">
                <span className="text-xs font-mono text-muted-foreground">02</span>
                <h2 className="text-xl font-bold font-mono text-foreground uppercase tracking-tight">
                  Education
                </h2>
              </div>

              <div className="space-y-4">
                {education.map((edu) => (
                  <div
                    key={`${edu.degree}-${edu.institution}`}
                    className="p-5 rounded-xl border border-border bg-card space-y-3"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2">
                      <div>
                        <p className="text-sm font-bold text-foreground font-mono">{edu.degree}</p>
                        <p className="text-xs text-muted-foreground font-mono">{edu.institution}</p>
                      </div>
                      <div className="flex flex-col sm:items-end gap-1 font-mono">
                        <span className="text-xs text-muted-foreground">{edu.period}</span>
                        <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-border bg-secondary text-xs text-muted-foreground w-fit">
                          <GraduationCap className="w-3.5 h-3.5 text-muted-foreground" />
                          <span>CGPA: {edu.cgpa}</span>
                        </span>
                      </div>
                    </div>

                    {edu.details && (
                      <p className="text-xs text-muted-foreground leading-relaxed font-sans">
                        {edu.details}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </section>

            {/* ── CERTIFICATES GALLERY ───────────────────────── */}
            <section className="space-y-4">
              <div className="flex items-center gap-3 border-b border-border pb-3">
                <span className="text-xs font-mono text-muted-foreground">03</span>
                <h2 className="text-xl font-bold font-mono text-foreground uppercase tracking-tight">
                  Certificates
                </h2>
              </div>

              {CERTIFICATES.length === 0 ? (
                <div className="flex flex-col items-center justify-center gap-3 p-10 rounded-xl border border-dashed border-border bg-card/40 text-center">
                  <Medal className="w-8 h-8 text-muted-foreground" />
                  <p className="text-sm font-mono text-muted-foreground">
                    Certificates will appear here as they are earned.
                  </p>
                  <p className="text-[11px] font-mono text-muted-foreground">
                    Currently pursuing AWS Cloud Practitioner &amp; related credentials.
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {CERTIFICATES.map((cert) => (
                    <a
                      key={cert.id}
                      href={cert.credentialUrl ?? cert.imagePath}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group rounded-xl border border-border bg-card hover:border-primary/40 transition-colors overflow-hidden no-underline"
                    >
                      <div className="aspect-[4/3] bg-secondary overflow-hidden">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={cert.imagePath}
                          alt={cert.title}
                          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                      </div>
                      <div className="p-4 space-y-1.5">
                        <div className="flex items-start justify-between gap-2">
                          <p className="text-sm font-bold text-foreground font-mono">{cert.title}</p>
                          <ExternalLink className="w-3.5 h-3.5 text-muted-foreground group-hover:text-muted-foreground transition-colors flex-shrink-0 mt-0.5" />
                        </div>
                        <p className="text-xs text-muted-foreground font-mono">{cert.issuer}</p>
                        <p className="text-[11px] text-muted-foreground font-mono">{cert.issuedAt}</p>
                      </div>
                    </a>
                  ))}
                </div>
              )}
            </section>
          </div>

          {/* ── RIGHT COLUMN ─────────────────────────────────── */}
          <aside className="lg:col-span-5 space-y-10">

            {/* Skills Snapshot */}
            <section className="space-y-4">
              <div className="flex items-center gap-3 border-b border-border pb-3">
                <span className="text-xs font-mono text-muted-foreground">04</span>
                <h2 className="text-xl font-bold font-mono text-foreground uppercase tracking-tight">
                  Skills
                </h2>
              </div>

              <div className="space-y-3">
                {skills.map((group) => (
                  <div
                    key={group.category}
                    className="p-4 rounded-xl border border-border bg-card space-y-2.5"
                  >
                    <div className="flex items-center gap-2">
                      <Code2 className="w-3.5 h-3.5 text-muted-foreground" />
                      <p className="text-xs font-mono uppercase tracking-wider text-muted-foreground font-bold">
                        {group.category}
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {group.items.map((item) => (
                        <span
                          key={item}
                          className="px-2.5 py-1 text-xs font-mono rounded-md border border-border bg-secondary text-muted-foreground"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Key Projects */}
            <section className="space-y-4">
              <div className="flex items-center gap-3 border-b border-border pb-3">
                <span className="text-xs font-mono text-muted-foreground">05</span>
                <h2 className="text-xl font-bold font-mono text-foreground uppercase tracking-tight">
                  Key Projects
                </h2>
              </div>

              <div className="space-y-3">
                {projects.map((p) => (
                  <div
                    key={p.id}
                    className="p-4 rounded-xl border border-border bg-card space-y-2"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="text-sm font-bold text-foreground font-mono truncate">{p.title}</p>
                        <p className="text-xs font-mono text-muted-foreground">{p.subtitle}</p>
                      </div>
                      <Link
                        href={`/projects/${p.id}`}
                        className="text-xs font-mono text-muted-foreground hover:text-foreground no-underline whitespace-nowrap transition-colors"
                      >
                        Details →
                      </Link>
                    </div>
                    <p className="text-xs text-muted-foreground leading-relaxed font-sans font-light">
                      {p.description}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* Availability */}
            <section className="space-y-4">
              <div className="flex items-center gap-3 border-b border-border pb-3">
                <span className="text-xs font-mono text-muted-foreground">06</span>
                <h2 className="text-xl font-bold font-mono text-foreground uppercase tracking-tight">
                  Availability
                </h2>
              </div>

              <div className="p-5 rounded-xl border border-border bg-card space-y-3">
                <div className="flex items-center gap-2 text-xs font-mono text-muted-foreground">
                  <Award className="w-4 h-4 text-muted-foreground" />
                  <span>Open to full-time and internship opportunities.</span>
                </div>
                <a
                  href={`mailto:${personal.email}`}
                  className="inline-flex items-center justify-center w-full px-4 py-2.5 rounded-lg border border-primary bg-primary text-primary-foreground hover:bg-accent/90 text-xs font-mono font-bold transition-colors no-underline"
                >
                  {personal.email}
                </a>
              </div>
            </section>
          </aside>
        </div>
      </div>
    </div>
  );
}
