import { useCallback, useEffect, useRef, useState } from "react";
import type { ImTokenAdapter } from "@tronweb3/tronwallet-adapter-imtoken";
import { isTronMainnet, type NetworkInfo } from "./tron-network";

export type WalletStatus =
  | "detecting" // looking for imToken's injected TRON wallet
  | "not-found" // page is not open inside the imToken DApp browser
  | "ready" // imToken found, waiting for the user to connect
  | "connecting"
  | "connected";

// Remembers that the user chose to connect, so a reload inside imToken restores it,
// while a user-initiated disconnect stays disconnected.
const SESSION_KEY = "goldvault.wallet.connected";

function readableError(err: unknown): string {
  const msg = err instanceof Error ? err.message : typeof err === "string" ? err : "";
  if (/reject|denied|cancel/i.test(msg)) return "Connection request was declined in imToken.";
  if (/not ?found/i.test(msg)) return "imToken TRON wallet was not found. Open this site in the imToken DApp browser.";
  return msg || "Could not connect to imToken. Please try again.";
}

export function useImTokenWallet() {
  const adapterRef = useRef<ImTokenAdapter | null>(null);
  const [status, setStatus] = useState<WalletStatus>("detecting");
  const [address, setAddress] = useState<string | null>(null);
  const [network, setNetwork] = useState<NetworkInfo | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isMobile, setIsMobile] = useState(false);

  const loadNetwork = useCallback(async (adapter: ImTokenAdapter) => {
    try {
      const n = await adapter.network();
      setNetwork({ networkType: n.networkType, chainId: n.chainId, fullNode: n.fullNode });
    } catch {
      setNetwork(null);
    }
  }, []);

  useEffect(() => {
    let cancelled = false;
    setIsMobile(/android|iphone|ipad|ipod/i.test(navigator.userAgent));

    void (async () => {
      // The SDK touches window, so it is loaded only in the browser.
      const { ImTokenAdapter, supportImToken } = await import("@tronweb3/tronwallet-adapter-imtoken");
      if (cancelled) return;
      const adapter = new ImTokenAdapter({
        // We show our own guidance instead of auto-opening token.im or deep-linking on click.
        openUrlWhenWalletNotFound: false,
        openAppWithDeeplink: false,
        checkTimeout: 3000,
      });
      adapterRef.current = adapter;

      const showConnected = (addr: string) => {
        setAddress(addr);
        setStatus("connected");
        void loadNetwork(adapter);
      };

      adapter.on("connect", (addr) => {
        if (window.localStorage.getItem(SESSION_KEY) === "1" && addr) showConnected(addr);
      });
      adapter.on("disconnect", () => {
        setAddress(null);
        setNetwork(null);
        setStatus(supportImToken() ? "ready" : "not-found");
      });

      // Wait for detection (the adapter polls for imToken's injected wallet).
      const deadline = Date.now() + 3500;
      while (!cancelled && !supportImToken() && Date.now() < deadline) {
        await new Promise((r) => setTimeout(r, 150));
      }
      if (cancelled) return;
      if (!supportImToken()) {
        setStatus("not-found");
        return;
      }
      if (adapter.connected && adapter.address && window.localStorage.getItem(SESSION_KEY) === "1") {
        showConnected(adapter.address);
      } else {
        setStatus("ready");
      }
    })();

    return () => {
      cancelled = true;
      adapterRef.current?.removeAllListeners();
    };
  }, [loadNetwork]);

  const connect = useCallback(async () => {
    const adapter = adapterRef.current;
    if (!adapter) return;
    setError(null);
    setStatus("connecting");
    try {
      // If imToken had already authorised this site but the user disconnected here,
      // reset the adapter so connect() runs the full flow again.
      if (adapter.connected) await adapter.disconnect();
      window.localStorage.setItem(SESSION_KEY, "1");
      await adapter.connect();
      const addr = adapter.address;
      if (!addr) throw new Error("imToken did not return a TRON address.");
      setAddress(addr);
      setStatus("connected");
      await loadNetwork(adapter);
    } catch (err) {
      window.localStorage.removeItem(SESSION_KEY);
      setError(readableError(err));
      setStatus(String(adapter.readyState) === "Found" ? "ready" : "not-found");
    }
  }, [loadNetwork]);

  const disconnect = useCallback(async () => {
    window.localStorage.removeItem(SESSION_KEY);
    const adapter = adapterRef.current;
    setAddress(null);
    setNetwork(null);
    setStatus("ready");
    if (adapter?.connected) await adapter.disconnect();
  }, []);

  const openInImToken = useCallback(async () => {
    const { openImTokenApp } = await import("@tronweb3/tronwallet-adapter-imtoken");
    openImTokenApp();
  }, []);

  return {
    status,
    address,
    network,
    isMainnet: isTronMainnet(network),
    error,
    isMobile,
    connect,
    disconnect,
    openInImToken,
  };
}
