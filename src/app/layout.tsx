import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Toaster } from "sonner";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });

export const metadata: Metadata = {
  title: "TherapyNotes AI - Clinical Note Generation for Therapists",
  description:
    "Generate professional clinical notes in seconds using AI. SOAP notes, DAP notes, Progress Notes, and Treatment Plans for mental health professionals.",
  keywords: [
    "therapy notes",
    "clinical notes",
    "SOAP notes",
    "DAP notes",
    "mental health",
    "therapist tools",
    "AI note generation",
  ],
  openGraph: {
    title: "TherapyNotes AI - Clinical Note Generation for Therapists",
    description:
      "Generate professional clinical notes in seconds using AI. Built for therapists, by therapists.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} font-sans antialiased`}>
        {children}
        <Toaster position="top-right" richColors />
      </body>
    </html>
  );
}
