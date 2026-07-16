import { create } from "zustand";

interface WalletState {
  isConnected: boolean;
  address?: string;
  isConnecting: boolean;
  balanceXlm: string;
  balanceUsdc: string;
  connect: () => Promise<void>;
  disconnect: () => void;
}

export const useWalletStore = create<WalletState>((set) => ({
  isConnected: false,
  address: undefined,
  isConnecting: false,
  balanceXlm: "0.00",
  balanceUsdc: "0.00",
  connect: async () => {
    set({ isConnecting: true });
    // Simulate wallet connection (Freighter adapter invocation)
    setTimeout(() => {
      set({
        isConnected: true,
        address: "GBBD47RXZ6DJDTR655CR7AD75637NEXCCISCL2JEBEG6425J676B55OC",
        isConnecting: false,
        balanceXlm: "450.25",
        balanceUsdc: "1250.00",
      });
    }, 800);
  },
  disconnect: () => {
    set({
      isConnected: false,
      address: undefined,
      balanceXlm: "0.00",
      balanceUsdc: "0.00",
    });
  },
}));
