import { useState, type ReactNode } from "react";
import { Check, Copy, Loader2, LogOut, ShieldCheck, Smartphone, TriangleAlert } from "lucide-react";
import { useImTokenWallet } from "@/lib/use-imtoken-wallet";

function StatusRow({ tone, label }: { tone: "gold" | "green" | "red" | "muted"; label: string }) {
  const dot = {
    gold: "bg-primary",
    green: "bg-success",
    red: "bg-destructive",
    muted: "bg-muted-foreground",
  }[tone];
  return (
    <div className="flex items-center gap-2 text-sm">
      <span className={`size-2 shrink-0 rounded-full ${dot}`} aria-hidden="true" />
      <span className="text-foreground">{label}</span>
    </div>
  );
}

function GoldButton({
  children,
  onClick,
  disabled,
}: {
  children: ReactNode;
  onClick: () => void;
  disabled?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className="inline-flex h-13 w-full items-center justify-center gap-2 rounded-lg bg-primary px-5 text-base font-semibold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:opacity-70"
    >
      {children}
    </button>
  );
}

export function WalletPanel() {
  const { status, address, network, isMainnet, error, isMobile, connect, disconnect, openInImToken } =
    useImTokenWallet();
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

  if (status === "connected" && address) {
    return (
      <section className="rounded-2xl border border-border bg-card p-6 sm:p-8" aria-labelledby="wallet-heading">
        <div className="flex items-center justify-between gap-3">
          <h1 id="wallet-heading" className="font-display text-[1.7rem] leading-tight font-semibold sm:text-3xl">
            Wallet Connected
          </h1>
          <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-success/15 px-2.5 py-1 text-xs font-semibold text-success">
            <Check className="size-3.5" aria-hidden="true" />
            Active
          </span>
        </div>
        <p className="mt-2 text-sm text-muted-foreground">Your imToken TRON wallet is linked to GoldVault.</p>

        <div className="mt-6 rounded-xl border border-gold-line bg-background/60 p-4">
          <div className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
            TRON Address
          </div>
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

        <dl className="mt-4 divide-y divide-border rounded-xl border border-border text-sm">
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
            <p>GoldVault works on TRON Mainnet only. Switch to TRON Mainnet in imToken, then reconnect.</p>
          </div>
        )}

        <button
          type="button"
          onClick={() => void disconnect()}
          className="mt-6 inline-flex h-12 w-full items-center justify-center gap-2 rounded-lg border border-destructive/50 text-sm font-semibold text-destructive transition-colors hover:bg-destructive/10"
        >
          <LogOut className="size-4" aria-hidden="true" />
          Disconnect
        </button>
      </section>
    );
  }

  return (
    <section className="rounded-2xl border border-border bg-card p-6 sm:p-8" aria-labelledby="wallet-heading">
      <h1 id="wallet-heading" className="font-display text-3xl font-semibold sm:text-4xl">
        Connect Wallet
      </h1>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
        Link your imToken TRON wallet to access GoldVault Exchange.
      </p>

      <div className="mt-6 rounded-xl border border-border bg-background/60 px-4 py-3.5">
        {status === "detecting" && <StatusRow tone="muted" label="Detecting imToken wallet…" />}
        {(status === "ready" || status === "connecting") && <StatusRow tone="green" label="imToken Detected" />}
        {status === "not-found" && <StatusRow tone="red" label="imToken not detected" />}
      </div>

      {status === "not-found" ? (
        <div className="mt-5 space-y-4">
          <div className="flex gap-3 rounded-xl border border-gold-line p-4 text-sm leading-relaxed">
            <Smartphone className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
            <p>
              Please open this website inside the <strong className="text-primary">imToken app’s DApp browser</strong>{" "}
              to connect your TRON wallet.
            </p>
          </div>
          {isMobile && <GoldButton onClick={() => void openInImToken()}>Open in imToken</GoldButton>}
        </div>
      ) : (
        <div className="mt-5">
          <GoldButton onClick={() => void connect()} disabled={status !== "ready"}>
            {status === "connecting" ? (
              <>
                <Loader2 className="size-5 animate-spin" aria-hidden="true" />
                Waiting for imToken…
              </>
            ) : status === "detecting" ? (
              "Checking wallet…"
            ) : (
              "Connect imToken Wallet"
            )}
          </GoldButton>
        </div>
      )}

      {error && (
        <p role="alert" className="mt-4 rounded-lg bg-destructive/10 px-3.5 py-2.5 text-sm text-destructive">
          {error}
        </p>
      )}

      <div className="mt-6 flex items-center justify-center gap-2 text-xs text-muted-foreground">
        <ShieldCheck className="size-4 text-primary" aria-hidden="true" />
        Secure Wallet Connection
      </div>
    </section>
  );
}
