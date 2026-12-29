import type { Metadata } from "next";
import "./globals.css";
import UbuntuDock from "@/components/UbuntuDock";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "2BigDev — LibreOffice AI Copilot & Future AI-Native Office Suite",
  description:
    "2BigDev builds privacy-first open-source AI software starting with LibreOffice AI Copilot: Universal BYOK, Portable History/BYODB, Voice & Vision, and 1-Click OS/MS Office 365 Themes.",
  keywords: [
    "2BigDev",
    "LibreOffice AI Copilot",
    "LibreOffice",
    "Open Source Office AI",
    "BYOK",
    "BYODB",
    "Ollama",
    "Ubuntu",
    "Privacy-First AI",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col antialiased">
        <UbuntuDock />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
