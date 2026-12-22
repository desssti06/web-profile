import { Geist, Space_Grotesk } from "next/font/google";
import "./globals.css";

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

export const metadata = {
  title: "Desti Nur Irawati — AI Engineer, Data Analyst & Frontend Developer",
  description:
    "Portfolio of Desti Nur Irawati: AI engineering, data science, and frontend projects, plus organization and volunteer experience.",
};

export const viewport = {
  themeColor: "#f4f5fa",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geist.variable} ${spaceGrotesk.variable} bg-background h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans">
        {children}
      </body>
    </html>
  );
}
