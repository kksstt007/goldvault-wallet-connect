import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/AppShell";

export const Route = createFileRoute("/market")({
  head: () => ({
    meta: [
      { title: "Market — GoldVault Exchange" },
      { name: "description", content: "Gold market prices on GoldVault Exchange." },
      { property: "og:title", content: "Market — GoldVault Exchange" },
      { property: "og:description", content: "Gold market prices on GoldVault Exchange." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: MarketPage,
});

function MarketPage() {
  return (
    <AppShell>
      <section className="rounded-2xl border border-border bg-card p-6 sm:p-8">
        <h1 className="font-display text-3xl font-semibold">Market</h1>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">Live gold prices will appear here.</p>
        <p className="mt-6 rounded-xl border border-gold-line px-4 py-3.5 text-sm text-foreground">Coming soon.</p>
      </section>
    </AppShell>
  );
}
