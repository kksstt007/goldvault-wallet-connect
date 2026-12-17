import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowLeftRight,
  ArrowRight,
  ChevronRight,
  Download,
  Globe,
  Headset,
  Landmark,
  ShieldCheck,
  TrendingUp,
  Upload,
  Users,
  type LucideIcon,
} from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { ProfileCard } from "@/components/ProfileCard";

export const Route = createFileRoute("/profile")({
  head: () => ({
    meta: [
      { title: "Profile — GoldVault Exchange" },
      { name: "description", content: "Your GoldVault Exchange account: wallet, balance, deposits, withdrawals and settings." },
      { property: "og:title", content: "Profile — GoldVault Exchange" },
      { property: "og:description", content: "Your GoldVault Exchange account: wallet, balance, deposits, withdrawals and settings." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ProfilePage,
});

const ACTIONS: { label: string; icon: LucideIcon; primary?: true }[] = [
  { label: "Deposit", icon: Download, primary: true },
  { label: "Withdraw", icon: Upload },
  { label: "Transfer", icon: ArrowLeftRight },
];

const MENU: { title: string; detail: string; icon: LucideIcon; viewDetails?: true }[] = [
  { title: "Copy Trading", detail: "Follow top traders and copy trades", icon: TrendingUp },
  { title: "Receiving Accounts", detail: "Manage your linked bank accounts and digital wallets", icon: Landmark },
  { title: "My Referrer", detail: "Your referral: Frank", icon: Users, viewDetails: true },
  { title: "Customer Service", detail: "Get help and support", icon: Headset },
  { title: "Fraud Prevention", detail: "Stay safe with our security tips", icon: ShieldCheck },
  { title: "Language & Currency", detail: "English • USDT", icon: Globe },
];

// Layout only for now: the buttons and rows have no actions yet.
function ProfilePage() {
  return (
    <AppShell>
      <div className="-mx-1.5 -my-3 space-y-3.5">
        <ProfileCard />

        <div className="grid grid-cols-3 gap-2.5">
          {ACTIONS.map(({ label, icon: Icon, primary }) => (
            <button
              key={label}
              type="button"
              className={`flex h-12 min-w-0 items-center justify-center gap-1.5 rounded-xl border border-primary/60 px-2 text-sm font-bold transition-transform active:scale-[0.97] ${
                primary ? "bg-gold-gradient text-primary-foreground shadow-gold" : "bg-panel-gradient text-foreground"
              }`}
            >
              <Icon className={`size-[1.15rem] shrink-0 ${primary ? "" : "text-primary"}`} aria-hidden="true" />
              <span className="truncate">{label}</span>
            </button>
          ))}
        </div>

        <ul className="space-y-2.5">
          {MENU.map(({ title, detail, icon: Icon, viewDetails }) => (
            <li key={title}>
              <button
                type="button"
                className="grid min-h-[4.25rem] w-full grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3.5 rounded-2xl border border-gold-line bg-panel-gradient px-4 py-2.5 text-left transition-colors active:border-primary"
              >
                <Icon className="size-7 shrink-0 text-primary" aria-hidden="true" />
                <span className="min-w-0">
                  <span className="block truncate text-[0.95rem] font-semibold">{title}</span>
                  <span className="block text-xs leading-snug text-muted-foreground">{detail}</span>
                </span>
                {viewDetails ? (
                  <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-primary px-3 py-1.5 text-xs font-semibold text-primary">
                    View Details
                    <ArrowRight className="size-3.5" aria-hidden="true" />
                  </span>
                ) : (
                  <ChevronRight className="size-5 shrink-0 text-foreground" aria-hidden="true" />
                )}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </AppShell>
  );
}
