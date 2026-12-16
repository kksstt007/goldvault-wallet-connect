import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/AppShell";
import { AddressCard, ConnectedBadge, NetworkDetails } from "@/components/ConnectedWallet";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Home — GoldVault Exchange" },
      { name: "description", content: "GoldVault Exchange, the premium gold trading platform. Connect your imToken TRON wallet to get started." },
      { property: "og:title", content: "Home — GoldVault Exchange" },
      { property: "og:description", content: "GoldVault Exchange, the premium gold trading platform. Connect your imToken TRON wallet to get started." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <AppShell>
      <section className="rounded-2xl border border-border bg-card p-6 sm:p-8" aria-labelledby="wallet-heading">
        <div className="flex items-center justify-between gap-3">
          <h1 id="wallet-heading" className="font-display text-[1.7rem] leading-tight font-semibold sm:text-3xl">
            Wallet Connected
          </h1>
          <ConnectedBadge />
        </div>
        <p className="mt-2 text-sm text-muted-foreground">Your imToken TRON wallet is linked to GoldVault.</p>
        <div className="mt-6">
          <AddressCard />
        </div>
        <div className="mt-4">
          <NetworkDetails />
        </div>
      </section>
    </AppShell>
  );
}
