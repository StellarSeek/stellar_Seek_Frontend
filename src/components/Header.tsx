"use client";

import Link from "next/link";
import { WalletConnectButton } from "@stellar-seek/design-system";
import { useWalletStore } from "../store/wallet.js";
import { Compass, Search, LayoutDashboard, MessageSquare } from "lucide-react";

export function Header() {
  const { isConnected, address, isConnecting, connect, disconnect } = useWalletStore();

  return (
    <header className="sticky top-0 z-50 border-b border-slate-800/80 bg-slate-950/70 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl h-16 items-center justify-between px-6">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <span className="bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400 bg-clip-text text-xl font-bold tracking-tight text-transparent">
            Stellar Seek
          </span>
          <span className="rounded-md bg-blue-500/10 px-1.5 py-0.5 text-[10px] font-semibold text-blue-400 border border-blue-500/20">
            Soroban SDK
          </span>
        </Link>

        {/* Navigation Links */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-300">
          <Link href="/" className="hover:text-white transition-colors flex items-center gap-1.5">
            <Compass className="h-4 w-4" /> Find Services
          </Link>
          <Link href="/dashboard" className="hover:text-white transition-colors flex items-center gap-1.5">
            <LayoutDashboard className="h-4 w-4" /> Dashboard
          </Link>
          <Link href="/chat" className="hover:text-white transition-colors flex items-center gap-1.5">
            <MessageSquare className="h-4 w-4" /> Live Chat
          </Link>
        </nav>

        {/* Action Button / Wallet Adapter */}
        <div className="flex items-center gap-4">
          <WalletConnectButton
            isConnected={isConnected}
            address={address}
            isConnecting={isConnecting}
            onConnect={connect}
            onDisconnect={disconnect}
          />
        </div>
      </div>
    </header>
  );
}
export default Header;
