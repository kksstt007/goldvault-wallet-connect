import { useState } from "react";
import { Check, Copy, TriangleAlert } from "lucide-react";
import { useWallet } from "@/lib/wallet-context";

export function AddressCard() {
  const { address } = useWallet();
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    if (!address) return;
    try {
      await navigator.clipboard.writeText(address);
    } catch {
      const el = document.createElement("textarea");
      el.value = address;
      document.body.appendChild(el);
      el.select();
      document.execCommand("copy");
      el.remove();
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="rounded-xl border border-gold-line bg-background/60 p-4">
      <div className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">TRON Address</div>
      <p className="mt-2 break-all font-mono text-sm leading-relaxed text-foreground" data-testid="wallet-address">
        {address}
      </p>
      <button
        type="button"
        onClick={copy}
        className="mt-3 inline-flex h-10 items-center gap-2 rounded-lg border border-border px-3.5 text-sm font-medium text-primary transition-colors hover:bg-accent"
      >
        {copied ? <Check className="size-4" aria-hidden="true" /> : <Copy className="size-4" aria-hidden="true" />}
        {copied ? "Copied" : "Copy Address"}
      </button>
    </div>
  );
}

export function NetworkDetails() {
  const { network, isMainnet } = useWallet();
  return (
    <>
      <dl className="divide-y divide-border rounded-xl border border-border text-sm">
        <div className="flex items-center justify-between gap-3 px-4 py-3">
          <dt className="text-muted-foreground">Network</dt>
          <dd className="font-medium">
            {network ? (isMainnet ? "TRON Mainnet" : `TRON ${network.networkType}`) : "Checking…"}
          </dd>
        </div>
        <div className="flex items-center justify-between gap-3 px-4 py-3">
          <dt className="text-muted-foreground">Chain ID</dt>
          <dd className="font-mono text-xs">{network?.chainId ?? "—"}</dd>
        </div>
        <div className="flex items-center justify-between gap-3 px-4 py-3">
          <dt className="text-muted-foreground">Wallet</dt>
          <dd className="font-medium">imToken</dd>
        </div>
      </dl>
      {network && !isMainnet && (
        <div role="alert" className="mt-4 flex gap-3 rounded-xl border border-destructive/40 bg-destructive/10 p-4 text-sm">
          <TriangleAlert className="mt-0.5 size-4 shrink-0 text-destructive" aria-hidden="true" />
          <p>GoldVault works on TRON Mainnet only. Switch to TRON Mainnet in imToken, then reopen this page.</p>
        </div>
      )}
    </>
  );
}

export function ConnectedBadge() {
  return (
    <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-success/15 px-2.5 py-1 text-xs font-semibold text-success">
      <Check className="size-3.5" aria-hidden="true" />
      Active
    </span>
  );
}
