import type { ReactNode } from "react";
import { Loader2, ShieldCheck, Smartphone } from "lucide-react";
import { useWallet } from "@/lib/wallet-context";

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
  const { status, error, isMobile, connect, openInImToken } = useWallet();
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
