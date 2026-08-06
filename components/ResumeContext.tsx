"use client";

import React, { createContext, useContext, useState } from "react";
import { ResumeModal } from "./ResumeModal";

interface ResumeContextType {
  isResumeOpen: boolean;
  openResumeModal: () => void;
  closeResumeModal: () => void;
}

const ResumeContext = createContext<ResumeContextType>({
  isResumeOpen: false,
  openResumeModal: () => {},
  closeResumeModal: () => {},
});

export function ResumeProvider({ children }: { children: React.ReactNode }) {
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  const openResumeModal = () => setIsResumeOpen(true);
  const closeResumeModal = () => setIsResumeOpen(false);

  return (
    <ResumeContext.Provider value={{ isResumeOpen, openResumeModal, closeResumeModal }}>
      {children}
      <ResumeModal isOpen={isResumeOpen} onClose={closeResumeModal} />
    </ResumeContext.Provider>
  );
}

export function useResumeModal() {
  return useContext(ResumeContext);
}
