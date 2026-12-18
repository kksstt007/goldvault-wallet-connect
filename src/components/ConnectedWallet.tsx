import { TriangleAlert } from "lucide-react";
import { useWallet } from "@/lib/wallet-context";

/** Shown only when the connected wallet is on a TRON network other than Mainnet. */
export function NetworkWarning() {
  const { network, isMainnet } = useWallet();
  if (!network || isMainnet) return null;
  return (
    <div role="alert" className="flex gap-3 rounded-xl border border-destructive/40 bg-destructive/10 p-4 text-sm">
      <TriangleAlert className="mt-0.5 size-4 shrink-0 text-destructive" aria-hidden="true" />
      <p>GoldVault works on TRON Mainnet only. Switch to TRON Mainnet in imToken, then reopen this page.</p>
    </div>
  );
}
