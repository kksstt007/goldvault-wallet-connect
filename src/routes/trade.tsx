import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/AppShell";

export const Route = createFileRoute("/trade")({
  head: () => ({
    meta: [
      { title: "Trade — GoldVault Exchange" },
      { name: "description", content: "Buy and sell gold on GoldVault Exchange." },
      { property: "og:title", content: "Trade — GoldVault Exchange" },
      { property: "og:description", content: "Buy and sell gold on GoldVault Exchange." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: TradePage,
});

function TradePage() {
  return (
    <AppShell>
      <section className="rounded-2xl border border-border bg-card p-6 sm:p-8">
        <h1 className="font-display text-3xl font-semibold">Trade</h1>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">Buying and selling gold will be available here.</p>
        <p className="mt-6 rounded-xl border border-gold-line px-4 py-3.5 text-sm text-foreground">Coming soon.</p>
      </section>
    </AppShell>
  );
}
