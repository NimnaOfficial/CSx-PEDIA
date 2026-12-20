import type { Metadata } from "next";
import { Inter, Fira_Code } from "next/font/google";
import "./globals.css";

// 🔥 GLOBAL SYSTEM COMPONENTS
import SmoothScroll from '@/components/SmoothScroll';
import AdminCipherGate from "@/components/AdminCipherGate";
import MobileBlocker from "@/components/MobileBlocker";
import LockdownGuardian from "@/components/LockdownGuardian";
import { ThemeProvider } from "@/context/ThemeContext";

// Initialize standard and tech-themed fonts
const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });
const firaCode = Fira_Code({ subsets: ["latin"], variable: "--font-mono" });

export const metadata: Metadata = {
  metadataBase: new URL("https://csx-pedia.vercel.app"),
  title: {
    default: "CSx-PEDIA | Cyber Warfare Matrix & Research Architecture",
    template: "%s | CSx-PEDIA",
  },
  description:
    "Enterprise cybersecurity research archive, systems engineering portfolio, and quad-protocol architecture vault by K.G.L. Sandanimne.",
  keywords: [
    "CSx-PEDIA",
    "Cybersecurity Research",
    "HyperII",
    "AgentGate",
    "NetC Compiler",
    "Lumina Wayland",
    "AquaIntel IoT",
    "Systems Engineering",
  ],
  openGraph: {
    title: "CSx-PEDIA | Cyber Warfare Matrix & Research Architecture",
    description:
      "37 deep technical research papers and 22 full-stack systems across post-quantum protocols, compilers, AI security, Wayland display engineering, and IoT SCADA.",
    url: "https://csx-pedia.vercel.app",
    siteName: "CSx-PEDIA",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "CSx-PEDIA | Cyber Warfare Matrix & Research Architecture",
    description:
      "Cybersecurity intelligence platform, 3D WebGL research vault, and systems architecture showcase.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${firaCode.variable}`}>
      <body className="bg-[var(--background)] text-[var(--foreground)] antialiased overflow-x-hidden selection:bg-blue-600/30 selection:text-blue-400 transition-colors duration-300">
      
        {/* ========================================= */}
        {/* THE GLOBAL THEME PROVIDER                 */}
        {/* Synchronizes light/dark mode everywhere   */}
        {/* ========================================= */}
        <ThemeProvider>
          {/* ========================================= */}
          {/* HARDWARE SECURITY FIREWALL                */}
          {/* Blocks mobile agents and small viewports  */}
          {/* ========================================= */}
          <MobileBlocker>
            
            {/* ========================================= */}
            {/* THE INVISIBLE ADMIN GATE                  */}
            {/* Listens globally for the 190436 cipher    */}
            {/* ========================================= */}
            <AdminCipherGate />
            
            {/* ========================================= */}
            {/* DEFCON 1 LOCKDOWN & DEFENSE GUARDIAN     */}
            {/* Enforces emergency system-wide lockdown   */}
            {/* ========================================= */}
            <LockdownGuardian>
              {/* ========================================= */}
              {/* THE MOMENTUM SCROLLING ENGINE             */}
              {/* Wraps the entire canvas for buttery scroll*/}
              {/* ========================================= */}
              <SmoothScroll>
                {children}
              </SmoothScroll>
            </LockdownGuardian>

          </MobileBlocker>
        </ThemeProvider>
        
      </body>
    </html>
  );
}
