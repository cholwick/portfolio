import type { Metadata } from "next";
import { Space_Grotesk, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

export const metadata: Metadata = {
  title: "Lake Arderne — Developer, Builder & Game Creator",
  description:
    "Bold & colorful portfolio of Lake Arderne — Software Development student at Da Vinci College building full-stack web apps, smart IoT dashboards, and Godot games.",
  openGraph: {
    type: "website",
    title: "Lake Arderne — Developer, Builder & Game Creator",
    description:
      "Software Development student at Da Vinci College building full-stack web apps, smart IoT dashboards, and Godot games.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${plusJakarta.variable} ${jetbrainsMono.variable} scroll-smooth`}
    >
      <body className="min-h-screen bg-[#FFFBF0] text-[#111118] font-sans antialiased selection:bg-[#C8FF00] selection:text-[#111118]">
        {children}
      </body>
    </html>
  );
}
