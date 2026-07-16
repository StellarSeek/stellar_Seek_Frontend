"use client";

import { useState } from "react";
import { Button, Badge, EscrowStateCard } from "@stellar-seek/design-system";
import { useWalletStore } from "../../store/wallet.js";
import {
  Wallet,
  Lock,
  ArrowUpRight,
  TrendingUp,
  Clock,
  CheckCircle,
  AlertTriangle,
} from "lucide-react";

// Mock bookings with escrow details
const INITIAL_BOOKINGS = [
  {
    id: "booking-101",
    providerName: "Marcus Vance",
    category: "Electrician",
    scheduledAt: "2026-07-16T14:00:00Z",
    hours: 3,
    totalCost: 135,
    token: "USDC",
    status: "CONFIRMED",
    paymentStatus: "ESCROWED",
    escrowContractId: "CC23...91XF",
  },
  {
    id: "booking-102",
    providerName: "David K. Chen",
    category: "Plumber",
    scheduledAt: "2026-07-12T10:00:00Z",
    hours: 2,
    totalCost: 100,
    token: "USDC",
    status: "COMPLETED",
    paymentStatus: "RELEASED",
    escrowContractId: "CC84...21QW",
  },
];

export default function Dashboard() {
  const { isConnected, address, balanceXlm, balanceUsdc, connect } = useWalletStore();
  const [bookings, setBookings] = useState(INITIAL_BOOKINGS);
  const [loadingActionId, setLoadingActionId] = useState<string | null>(null);

  const handleRelease = (bookingId: string) => {
    setLoadingActionId(bookingId);
    // Simulate smart contract release call
    setTimeout(() => {
      setBookings((prev) =>
        prev.map((b) =>
          b.id === bookingId
            ? { ...b, status: "COMPLETED", paymentStatus: "RELEASED" }
            : b
        )
      );
      setLoadingActionId(null);
    }, 1200);
  };

  const handleRefund = (bookingId: string) => {
    setLoadingActionId(bookingId);
    // Simulate smart contract refund call
    setTimeout(() => {
      setBookings((prev) =>
        prev.map((b) =>
          b.id === bookingId
            ? { ...b, status: "REFUNDED", paymentStatus: "REFUNDED" }
            : b
        )
      );
      setLoadingActionId(null);
    }, 1200);
  };

  const handleDispute = (bookingId: string) => {
    setLoadingActionId(bookingId);
    // Simulate smart contract dispute call
    setTimeout(() => {
      setBookings((prev) =>
        prev.map((b) =>
          b.id === bookingId ? { ...b, status: "DISPUTED" } : b
        )
      );
      setLoadingActionId(null);
    }, 1200);
  };

  if (!isConnected) {
    return (
      <div className="mx-auto max-w-xl px-6 py-24 text-center">
        <div className="h-16 w-16 rounded-full bg-blue-900/20 border border-blue-700/30 flex items-center justify-center text-blue-400 mx-auto mb-6">
          <Wallet className="h-8 w-8" />
        </div>
        <h2 className="text-2xl font-bold text-slate-100">Connect Wallet Required</h2>
        <p className="mt-3 text-slate-400 text-sm">
          Please connect your Stellar wallet (Freighter, WalletKit, or Passkeys) to view your dashboard, check payments, and manage active escrows.
        </p>
        <Button variant="default" onClick={connect} className="mt-8">
          Connect Wallet
        </Button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-6 py-12">
      {/* Dashboard Welcome Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-900 pb-8">
        <div>
          <h2 className="text-3xl font-extrabold tracking-tight text-slate-100">User Dashboard</h2>
          <p className="text-sm text-slate-400 mt-1">
            Manage your decentralized service requests, balances, and escrow status.
          </p>
        </div>
        <div className="flex items-center gap-2 font-mono text-xs text-slate-400 glassmorphism px-4 py-2 rounded-xl">
          <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
          Connected: {address?.slice(0, 12)}...{address?.slice(-12)}
        </div>
      </div>

      {/* Grid: Wallet Analytics & Platform Actions */}
      <div className="grid md:grid-cols-3 gap-6 mt-8">
        {/* Wallet Balances Card */}
        <div className="glassmorphism rounded-2xl p-6 border border-slate-800/80">
          <h3 className="text-sm font-semibold text-slate-400 flex items-center gap-1.5">
            <Wallet className="h-4 w-4 text-blue-400" /> Wallet Balance
          </h3>
          <div className="mt-6 space-y-4">
            <div className="flex items-baseline justify-between">
              <span className="text-sm text-slate-500 font-medium">Stellar native (XLM)</span>
              <span className="text-2xl font-bold text-slate-100">{balanceXlm} XLM</span>
            </div>
            <div className="flex items-baseline justify-between border-t border-slate-800/80 pt-4">
              <span className="text-sm text-slate-500 font-medium">Stablecoin (USDC)</span>
              <span className="text-2xl font-bold text-slate-100">{balanceUsdc} USDC</span>
            </div>
          </div>
        </div>

        {/* Platform Stat 2 */}
        <div className="glassmorphism rounded-2xl p-6 border border-slate-800/80">
          <h3 className="text-sm font-semibold text-slate-400 flex items-center gap-1.5">
            <Lock className="h-4 w-4 text-indigo-400" /> Locked Escrow Volume
          </h3>
          <div className="mt-6 flex flex-col justify-between">
            <span className="text-3xl font-black text-indigo-400">
              {bookings
                .filter((b) => b.paymentStatus === "ESCROWED")
                .reduce((acc, curr) => acc + curr.totalCost, 0)}{" "}
              USDC
            </span>
            <span className="text-xs text-slate-500 mt-2 flex items-center gap-1">
              <TrendingUp className="h-3 w-3 text-emerald-400" /> 100% cryptographic safety rate
            </span>
          </div>
        </div>

        {/* Platform Stat 3 */}
        <div className="glassmorphism rounded-2xl p-6 border border-slate-800/80">
          <h3 className="text-sm font-semibold text-slate-400 flex items-center gap-1.5">
            <Clock className="h-4 w-4 text-purple-400" /> Completed Bookings
          </h3>
          <div className="mt-6 flex flex-col justify-between">
            <span className="text-3xl font-black text-purple-400">
              {bookings.filter((b) => b.status === "COMPLETED").length} Jobs
            </span>
            <span className="text-xs text-slate-500 mt-2">
              Reviews cryptographically validated on the blockchain
            </span>
          </div>
        </div>
      </div>

      {/* Bookings & Escrow Management Section */}
      <div className="mt-12">
        <h3 className="text-2xl font-bold tracking-tight text-slate-100">My Escrow Activities</h3>
        <p className="text-sm text-slate-400 mt-1">
          Lock/release status of ongoing works linked to Soroban Escrow contracts.
        </p>

        <div className="grid md:grid-cols-2 gap-6 mt-8">
          {bookings.map((booking) => (
            <div key={booking.id} className="flex flex-col gap-2">
              <div className="glassmorphism border border-slate-800/80 rounded-2xl p-6 flex flex-col gap-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-bold text-slate-100">{booking.providerName}</h4>
                    <span className="text-xs text-slate-500 font-semibold">{booking.category}</span>
                  </div>
                  <Badge
                    variant={
                      booking.status === "COMPLETED"
                        ? "success"
                        : booking.status === "DISPUTED"
                          ? "warning"
                          : booking.status === "REFUNDED"
                            ? "danger"
                            : "default"
                    }
                  >
                    {booking.status}
                  </Badge>
                </div>

                <div className="text-xs text-slate-400 space-y-1">
                  <p>Scheduled: {new Date(booking.scheduledAt).toLocaleString()}</p>
                  <p>Duration: {booking.hours} hours</p>
                </div>

                <EscrowStateCard
                  bookingId={booking.id}
                  contractId={booking.escrowContractId}
                  status={booking.status}
                  paymentStatus={booking.paymentStatus}
                  totalCost={booking.totalCost}
                  token={booking.token}
                  onRelease={() => handleRelease(booking.id)}
                  onRefund={() => handleRefund(booking.id)}
                  onDispute={() => handleDispute(booking.id)}
                  isActionLoading={loadingActionId === booking.id}
                  userRole="CUSTOMER"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
