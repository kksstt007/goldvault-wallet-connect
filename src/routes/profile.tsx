import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/AppShell";
import { AddressCard, ConnectedBadge } from "@/components/ConnectedWallet";

export const Route = createFileRoute("/profile")({
  head: () => ({
    meta: [
      { title: "Profile — GoldVault Exchange" },
      { name: "description", content: "Your connected imToken TRON wallet on GoldVault Exchange." },
      { property: "og:title", content: "Profile — GoldVault Exchange" },
      { property: "og:description", content: "Your connected imToken TRON wallet on GoldVault Exchange." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ProfilePage,
});

function ProfilePage() {
  return (
    <AppShell>
      <section className="rounded-2xl border border-border bg-card p-6 sm:p-8">
        <div className="flex items-center justify-between gap-3">
          <h1 className="font-display text-3xl font-semibold">Profile</h1>
          <ConnectedBadge />
        </div>
        <p className="mt-2 text-sm text-muted-foreground">Your account is your connected imToken wallet.</p>
        <div className="mt-6">
          <AddressCard />
        </div>
      </section>
    </AppShell>
  );
}
