import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Geist } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";

// import { cn } from "@/lib/utils";

const geist = Geist({ subsets: ["latin"], variable: "--font-sans" });

export const metadata: Metadata = {
  title: "CarePulse",
  description: "A healthcare management system",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // <html lang="en" className={`${font_sans.variable} h-full antialiased`}>
    <html lang="en" className={cn("antialiased", "font-sans", geist.variable)}>
      <body className="min-h-screen bg-dark-300 flex flex-col font-sans text-white">{children}</body>
    </html>
  );
}
