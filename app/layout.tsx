import type { Metadata } from "next";
import ClientLayout from "./ClientLayout";
import "./globals.css";

export const metadata: Metadata = {
  title: "Lelin Panda | Full Stack Developer",
  description: "Portfolio of Lelin Panda, a full stack developer crafting high-performance web applications, modern frontend experiences & scalable backend systems.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="min-h-screen flex flex-col bg-[#030012] text-foreground antialiased relative">
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}
