"use client";

import { useState } from "react";
import Link from "next/link";
import { Button, Badge } from "@stellar-seek/design-system";
import { useWalletStore } from "../store/wallet.js";
import {
  Search,
  ShieldCheck,
  Star,
  Users,
  Lock,
  ArrowRight,
  Zap,
  Hammer,
  Sparkles,
} from "lucide-react";

// Mock featured providers list for visual display
const FEATURED_PROVIDERS = [
  {
    id: "p1",
    name: "Marcus Vance",
    category: "Electrician",
    rating: 4.9,
    reviews: 142,
    hourlyRate: 45,
    wallet: "GBAJ...7F3D",
    verified: true,
    skills: ["Smart Home", "Rewiring", "Fault Detection"],
  },
  {
    id: "p2",
    name: "Elena Rostova",
    category: "Photographer",
    rating: 4.8,
    reviews: 98,
    hourlyRate: 65,
    wallet: "GD3K...R92K",
    verified: true,
    skills: ["Portraits", "Corporate Events", "Editing"],
  },
  {
    id: "p3",
    name: "David K. Chen",
    category: "Plumber",
    rating: 4.95,
    reviews: 204,
    hourlyRate: 50,
    wallet: "GCX8...J2KL",
    verified: true,
    skills: ["Leak Detection", "Boilers", "Emergency"],
  },
];

const CATEGORIES = [
  { name: "Electrician", icon: Zap, count: 18 },
  { name: "Plumber", icon: Hammer, count: 24 },
  { name: "Photographer", icon: Sparkles, count: 15 },
  { name: "Tutor", icon: Users, count: 32 },
];

export default function Home() {
  const { isConnected, connect } = useWalletStore();
  const [searchCategory, setSearchCategory] = useState("");

  return (
    <div className="mx-auto max-w-7xl px-6 py-12 md:py-20">
      {/* 1. HERO SECTION */}
      <div className="text-center max-w-4xl mx-auto flex flex-col items-center">
        <Badge variant="verified" className="mb-6 px-4 py-1.5 text-xs font-semibold gap-1.5">
          <ShieldCheck className="h-4 w-4 text-indigo-400" />
          Stellar Soroban Mainnet Beta Integration
        </Badge>
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight leading-tight md:leading-none">
          Decentralized Service Marketplaces
          <span className="block mt-3 bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400 bg-clip-text text-transparent">
            With Zero Escrow Friction.
          </span>
        </h1>
        <p className="mt-6 text-lg md:text-xl text-slate-400 max-w-2xl leading-relaxed">
          Stellar Seek connects you with certified artisans and service providers. Payments are
          guaranteed using autonomous Soroban escrow smart contracts.
        </p>

        {/* Hero Actions */}
        <div className="mt-8 flex flex-col sm:flex-row items-center gap-4 w-full justify-center">
          {!isConnected ? (
            <Button size="lg" variant="default" onClick={connect} className="w-full sm:w-auto shadow-indigo-600/20 shadow-lg">
              Get Started (Connect Wallet)
            </Button>
          ) : (
            <Link href="/dashboard" className="w-full sm:w-auto">
              <Button size="lg" variant="default" className="w-full sm:w-auto">
                Go to Dashboard <ArrowRight className="h-4 w-4 ml-1.5" />
              </Button>
            </Link>
          )}
          <Link href="#learn-more" className="w-full sm:w-auto">
            <Button size="lg" variant="outline" className="w-full sm:w-auto border-slate-700 hover:border-slate-500">
              See How It Works
            </Button>
          </Link>
        </div>
      </div>

      {/* 2. SEARCH & FILTER MODULE */}
      <div className="mt-16 max-w-3xl mx-auto glassmorphism rounded-2xl p-4 shadow-xl border border-slate-800/80">
        <div className="flex flex-col md:flex-row gap-3">
          <div className="relative flex-grow">
            <Search className="absolute left-4 top-3.5 h-5 w-5 text-slate-500" />
            <input
              type="text"
              placeholder="What service do you need today? e.g. Electrician..."
              value={searchCategory}
              onChange={(e) => setSearchCategory(e.target.value)}
              className="w-full bg-slate-900 border border-slate-800 rounded-xl py-3.5 pl-12 pr-4 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
          <Button variant="default" className="md:w-36 h-12 flex items-center justify-center gap-2">
            <Search className="h-4 w-4" /> Search
          </Button>
        </div>
      </div>

      {/* 3. CATEGORY HIGHLIGHTS */}
      <div className="mt-20">
        <h3 className="text-2xl font-bold text-slate-100 tracking-tight">Popular Categories</h3>
        <p className="text-sm text-slate-400 mt-1">Direct access to decentralized specialized talent</p>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
          {CATEGORIES.map((cat, i) => {
            const Icon = cat.icon;
            return (
              <div
                key={i}
                className="glassmorphism rounded-2xl p-6 glow-card transition-all duration-200 cursor-pointer"
              >
                <div className="h-10 w-10 rounded-xl bg-blue-900/30 border border-blue-700/30 flex items-center justify-center text-blue-400">
                  <Icon className="h-5 w-5" />
                </div>
                <h4 className="font-semibold text-slate-200 mt-4">{cat.name}</h4>
                <p className="text-xs text-slate-500 mt-1">{cat.count} verified providers</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* 4. HOW IT WORKS / ON-CHAIN ESCROW PROOF */}
      <div id="learn-more" className="mt-28 border-t border-slate-900 pt-16">
        <div className="text-center max-w-3xl mx-auto">
          <h3 className="text-3xl font-extrabold tracking-tight">Web3 Security with Web2 Ease</h3>
          <p className="mt-3 text-slate-400 text-sm md:text-base">
            Every step is verified cryptographically. Your money remains yours until you approve the completed job.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mt-12">
          <div className="glassmorphism border border-slate-800/80 rounded-2xl p-6 relative">
            <div className="absolute top-4 right-4 text-4xl font-black text-slate-800/60 pointer-events-none">01</div>
            <div className="h-12 w-12 rounded-xl bg-indigo-900/30 border border-indigo-700/30 flex items-center justify-center text-indigo-400 mb-6">
              <Lock className="h-6 w-6" />
            </div>
            <h4 className="text-lg font-bold text-slate-100">Smart Escrow Lockup</h4>
            <p className="mt-2 text-sm text-slate-400 leading-relaxed">
              When booking an artisan, funds are committed to an autonomous Soroban contract. The provider sees the funds are guaranteed.
            </p>
          </div>

          <div className="glassmorphism border border-slate-800/80 rounded-2xl p-6 relative">
            <div className="absolute top-4 right-4 text-4xl font-black text-slate-800/60 pointer-events-none">02</div>
            <div className="h-12 w-12 rounded-xl bg-indigo-900/30 border border-indigo-700/30 flex items-center justify-center text-indigo-400 mb-6">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <h4 className="text-lg font-bold text-slate-100">Verified DIDs & Reviews</h4>
            <p className="mt-2 text-sm text-slate-400 leading-relaxed">
              Provider profiles use Decentralized Identifiers (DIDs). Review comments and ratings are stored via cryptographic hashes on-chain.
            </p>
          </div>

          <div className="glassmorphism border border-slate-800/80 rounded-2xl p-6 relative">
            <div className="absolute top-4 right-4 text-4xl font-black text-slate-800/60 pointer-events-none">03</div>
            <div className="h-12 w-12 rounded-xl bg-indigo-900/30 border border-indigo-700/30 flex items-center justify-center text-indigo-400 mb-6">
              <Sparkles className="h-6 w-6" />
            </div>
            <h4 className="text-lg font-bold text-slate-100">Instant Settlement</h4>
            <p className="mt-2 text-sm text-slate-400 leading-relaxed">
              Upon job completion, sign the release. The smart contract instantly routes USDC or XLM. If there's an issue, initiate dispute resolution.
            </p>
          </div>
        </div>
      </div>

      {/* 5. FEATURED PROVIDERS */}
      <div className="mt-28">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-2xl font-bold tracking-tight text-slate-100">Verified Service Providers</h3>
            <p className="text-sm text-slate-400 mt-1">High-performance providers with on-chain badges</p>
          </div>
          <Link href="/dashboard" className="text-sm font-semibold text-blue-400 hover:text-blue-300 transition-colors flex items-center gap-1">
            Browse All <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mt-8">
          {FEATURED_PROVIDERS.map((provider) => (
            <div
              key={provider.id}
              className="glassmorphism border border-slate-800/80 rounded-2xl p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between">
                  <div>
                    <h4 className="font-bold text-slate-100">{provider.name}</h4>
                    <p className="text-xs text-indigo-400 font-mono mt-0.5">{provider.wallet}</p>
                  </div>
                  {provider.verified && (
                    <Badge variant="verified">Verified</Badge>
                  )}
                </div>

                <div className="flex items-center gap-1 mt-4 text-amber-400 text-sm">
                  <Star className="h-4 w-4 fill-amber-400" />
                  <span className="font-bold text-slate-200">{provider.rating}</span>
                  <span className="text-slate-500 font-normal">({provider.reviews} reviews)</span>
                </div>

                <div className="mt-2 text-xs font-semibold text-slate-400">
                  Category: <span className="text-slate-200">{provider.category}</span>
                </div>

                <div className="flex flex-wrap gap-1.5 mt-4">
                  {provider.skills.map((skill, index) => (
                    <span
                      key={index}
                      className="text-[10px] font-semibold bg-slate-800 text-slate-300 border border-slate-700/60 rounded px-2 py-0.5"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-8 border-t border-slate-800/80 pt-4 flex items-center justify-between">
                <div>
                  <span className="text-sm text-slate-500">Hourly Rate</span>
                  <p className="text-lg font-bold text-slate-100">{provider.hourlyRate} USDC/hr</p>
                </div>
                <Link href="/dashboard">
                  <Button variant="default" size="sm">
                    Book Now
                  </Button>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
