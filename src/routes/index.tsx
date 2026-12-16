import { createFileRoute } from "@tanstack/react-router";
import { GoldVaultLogo } from "@/components/GoldVaultLogo";
import { WalletPanel } from "@/components/WalletPanel";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Connect Wallet — GoldVault Exchange" },
      { name: "description", content: "Connect your imToken TRON wallet to GoldVault Exchange, the premium gold trading platform." },
      { property: "og:title", content: "Connect Wallet — GoldVault Exchange" },
      { property: "og:description", content: "Connect your imToken TRON wallet to GoldVault Exchange." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="flex min-h-dvh flex-col">
      <header className="border-b border-border">
        <div className="mx-auto grid max-w-5xl grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-5 py-4">
          <GoldVaultLogo />
          <span className="inline-flex items-center gap-2 rounded-full border border-gold-line px-3 py-1.5 text-xs font-semibold text-foreground">
            <span className="size-2 rounded-full bg-success" aria-hidden="true" />
            TRON Mainnet
          </span>
        </div>
      </header>

      <main className="flex flex-1 items-start justify-center px-5 py-10 sm:items-center sm:py-16">
        <div className="w-full max-w-md">
          <p className="mb-4 text-center text-[11px] font-semibold uppercase tracking-[0.32em] text-primary">
            Premium Gold Trading
          </p>
          <WalletPanel />
        </div>
      </main>

      <footer className="border-t border-border px-5 py-5 text-center text-xs text-muted-foreground">
        © GoldVault Exchange · Connection only reads your wallet address. No funds are moved.
      </footer>
    </div>
  );
}
