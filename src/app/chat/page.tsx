"use client";

import { useState, useEffect } from "react";
import { Button } from "@stellar-seek/design-system";
import { useWalletStore } from "../../store/wallet.js";
import { MessageSquare, Send, User, ShieldAlert } from "lucide-react";

interface ChatMessage {
  id: string;
  sender: "customer" | "provider" | "system";
  content: string;
  timestamp: Date;
}

export default function ChatPage() {
  const { isConnected, connect } = useWalletStore();
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "m1",
      sender: "system",
      content: "Secure chat started with Marcus Vance. Cryptographic identities loaded.",
      timestamp: new Date(Date.now() - 1000 * 60 * 5),
    },
    {
      id: "m2",
      sender: "provider",
      content: "Hello! I am ready to start on the smart home rewiring job tomorrow.",
      timestamp: new Date(Date.now() - 1000 * 60 * 4),
    },
    {
      id: "m3",
      sender: "customer",
      content: "Perfect. I have funded the Soroban escrow with 135 USDC.",
      timestamp: new Date(Date.now() - 1000 * 60 * 3),
    },
  ]);
  const [inputMsg, setInputMsg] = useState("");

  const handleSend = () => {
    if (!inputMsg.trim()) return;
    const newMsg: ChatMessage = {
      id: `m-${Date.now()}`,
      sender: "customer",
      content: inputMsg,
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, newMsg]);
    setInputMsg("");

    // Simulate provider auto response after 1s
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          id: `m-resp-${Date.now()}`,
          sender: "provider",
          content: "Received! Looking forward to wrapping this up tomorrow.",
          timestamp: new Date(),
        },
      ]);
    }, 1200);
  };

  if (!isConnected) {
    return (
      <div className="mx-auto max-w-xl px-6 py-24 text-center">
        <div className="h-16 w-16 rounded-full bg-blue-900/20 border border-blue-700/30 flex items-center justify-center text-blue-400 mx-auto mb-6">
          <MessageSquare className="h-8 w-8" />
        </div>
        <h2 className="text-2xl font-bold text-slate-100">Connect Wallet Required</h2>
        <p className="mt-3 text-slate-400 text-sm">
          Please connect your Stellar wallet to use the secure end-to-end encrypted messaging service with service providers.
        </p>
        <Button variant="default" onClick={connect} className="mt-8">
          Connect Wallet
        </Button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-6 py-12">
      <div className="grid md:grid-cols-3 gap-6 h-[600px] border border-slate-800 rounded-2xl overflow-hidden glassmorphism shadow-xl">
        {/* Left column: Chat List */}
        <div className="border-r border-slate-800/80 bg-slate-950/40 p-4">
          <h3 className="font-bold text-slate-200 px-2 py-1 mb-4">Conversations</h3>
          <div className="space-y-1.5">
            <div className="flex items-center gap-3 p-3 bg-indigo-950/20 border border-indigo-500/20 rounded-xl cursor-pointer">
              <div className="h-9 w-9 rounded-full bg-slate-800 flex items-center justify-center text-slate-200">
                <User className="h-4.5 w-4.5" />
              </div>
              <div className="flex-grow min-w-0">
                <p className="text-sm font-semibold text-slate-100 truncate">Marcus Vance</p>
                <p className="text-xs text-slate-400 truncate">Electrician</p>
              </div>
              <span className="h-2 w-2 rounded-full bg-blue-400 shrink-0" />
            </div>
          </div>
        </div>

        {/* Right column: Active Chat Box */}
        <div className="md:col-span-2 flex flex-col justify-between h-full bg-slate-900/30">
          {/* Header */}
          <div className="h-14 border-b border-slate-800/80 px-6 flex items-center justify-between bg-slate-950/40">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              <span className="text-sm font-semibold text-slate-200">Marcus Vance</span>
            </div>
            <Badge variant="verified">DID Verified</Badge>
          </div>

          {/* Messages list */}
          <div className="flex-grow overflow-y-auto p-6 space-y-4">
            {messages.map((msg) => {
              if (msg.sender === "system") {
                return (
                  <div key={msg.id} className="flex justify-center">
                    <div className="rounded-lg bg-slate-800/40 border border-slate-800 px-3.5 py-1.5 text-[11px] text-slate-400 flex items-center gap-1.5">
                      <ShieldAlert className="h-3.5 w-3.5 text-indigo-400" />
                      {msg.content}
                    </div>
                  </div>
                );
              }

              const isCustomer = msg.sender === "customer";
              return (
                <div
                  key={msg.id}
                  className={`flex ${isCustomer ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[70%] rounded-2xl px-4 py-2.5 text-sm ${
                      isCustomer
                        ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-tr-none"
                        : "bg-slate-800/80 text-slate-200 border border-slate-700/60 rounded-tl-none"
                    }`}
                  >
                    <p className="leading-relaxed">{msg.content}</p>
                    <span className="block text-[9px] text-slate-400/80 text-right mt-1.5 font-mono">
                      {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Input form */}
          <div className="p-4 border-t border-slate-800/80 bg-slate-950/40">
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Type your secure message..."
                value={inputMsg}
                onChange={(e) => setInputMsg(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSend()}
                className="flex-grow bg-slate-900 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
              <Button onClick={handleSend} className="h-10.5 w-10.5 rounded-xl p-0 flex items-center justify-center shrink-0">
                <Send className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
