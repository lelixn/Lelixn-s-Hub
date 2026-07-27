"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { FileText, Download, Briefcase, Mail } from "lucide-react";
import { ResumeCard } from "./ResumeCard";

interface ResumeActionsProps {
  onClose: () => void;
}

export function ResumeActions({ onClose }: ResumeActionsProps) {
  const router = useRouter();

  const handleOpenResumePDF = () => {
    onClose();
    window.open("/Lelien Resume.pdf", "_blank");
  };

  const handleDownloadPDF = () => {
    const link = document.createElement("a");
    link.href = "/Lelien Resume.pdf";
    link.download = "Lelien_Panda_Resume.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleViewProjects = () => {
    onClose();
    router.push("/projects");
  };

  const handleContact = () => {
    onClose();
    router.push("/contact");
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
      <ResumeCard
        icon={FileText}
        title="View Resume PDF"
        description="Open my complete official ATS-friendly resume in a new tab."
        buttonText="Open Resume"
        onClick={handleOpenResumePDF}
        badge="Official PDF"
      />

      <ResumeCard
        icon={Download}
        title="Download Resume"
        description="Download the latest copy of my Software Developer resume."
        buttonText="Download PDF"
        onClick={handleDownloadPDF}
        badge="Direct Download"
      />

      <ResumeCard
        icon={Briefcase}
        title="View Projects"
        description="Explore my engineering projects including System Pulse & ResourceFlow."
        buttonText="Explore Projects"
        onClick={handleViewProjects}
      />

      <ResumeCard
        icon={Mail}
        title="Contact Me"
        description="Get in touch via email or phone for software engineering roles."
        buttonText="Get in Touch"
        onClick={handleContact}
      />
    </div>
  );
}
