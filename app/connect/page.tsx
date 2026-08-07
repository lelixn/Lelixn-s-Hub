import type { Metadata } from "next";
import { ConnectContent } from "./ConnectContent";

export const metadata: Metadata = {
  title: "Connect — Lelien Panda",
  description:
    "Connect with Lelien Panda for full-time roles, internships, freelance projects, open source collaborations, and hackathons.",
};

export default function ConnectPage() {
  return <ConnectContent />;
}
