import type { Metadata } from "next";
import Header from "../components/Header.js";
import "./globals.css";

export const metadata: Metadata = {
  title: "Stellar Seek — Decentralized Service Marketplace",
  description:
    "Hire verified service professionals and secure payments with on-chain Soroban escrow smart contracts on the Stellar ecosystem.",
  keywords: ["stellar", "soroban", "escrow", "service marketplace", "web3", "artisans"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased min-h-screen flex flex-col">
        {/* Decorative glowing gradient elements */}
        <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-blue-900/10 blur-[120px] pointer-events-none pulse-bg" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50vw] h-[50vw] rounded-full bg-indigo-900/10 blur-[120px] pointer-events-none pulse-bg" />

        <Header />
        
        <main className="flex-grow">{children}</main>

        <footer className="border-t border-slate-900 bg-slate-950/80 py-8 mt-16">
          <div className="mx-auto max-w-7xl px-6 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-slate-500">
            <div>
              &copy; {new Date().getFullYear()} Stellar Seek Inc. All rights reserved.
            </div>
            <div className="flex gap-6">
              <a href="#" className="hover:text-slate-300">Privacy Policy</a>
              <a href="#" className="hover:text-slate-300">Terms of Service</a>
              <a href="#" className="hover:text-slate-300">Audit Reports</a>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
