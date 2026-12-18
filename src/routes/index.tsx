import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowDown,
  ArrowLeftRight,
  ArrowRight,
  ArrowUp,
  BarChart3,
  CandlestickChart,
  Coins,
  CreditCard,
  Download,
  Eye,
  LayoutGrid,
  Upload,
  Wallet,
  Zap,
  type LucideIcon,
} from "lucide-react";
import balanceBg from "@/assets/balance-card-bg.webp.asset.json";
import welcomeBonus from "@/assets/welcome-bonus.webp.asset.json";
import { AppShell } from "@/components/AppShell";
import { NetworkWarning } from "@/components/ConnectedWallet";
import { HomeBanner } from "@/components/HomeBanner";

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

const QUICK: { label: string; icon: LucideIcon; to?: "/trade" }[] = [
  { label: "Trade", icon: CandlestickChart, to: "/trade" },
  { label: "Convert", icon: ArrowLeftRight },
  { label: "Buy Crypto", icon: CreditCard },
  { label: "Earn", icon: Coins },
  { label: "More", icon: LayoutGrid },
];

const TABS = ["Popular", "Gainers", "Losers", "New Listing"] as const;

// Sample figures from the design; live prices come later.
const COINS = [
  { symbol: "USDT", name: "Tether", glyph: "₮", color: "bg-coin-usdt", price: "$1.0000", change: "+0.01%" },
  { symbol: "TRX", name: "TRON", glyph: "T", color: "bg-coin-trx", price: "$0.1254", change: "+3.21%" },
  { symbol: "BTC", name: "Bitcoin", glyph: "₿", color: "bg-coin-btc", price: "$104,320.00", change: "+1.87%" },
  { symbol: "ETH", name: "Ethereum", glyph: "Ξ", color: "bg-coin-eth", price: "$3,742.50", change: "+2.12%" },
];

const ACTIVITY = [{ title: "Deposit Success", amount: "+100.00 USDT", time: "2 mins ago" }];

const QUICK_CLASS =
  "flex min-w-0 flex-col items-center justify-center gap-1.5 rounded-xl border border-gold-line bg-panel-gradient px-1 py-3 text-[11px] font-semibold transition-colors active:border-primary";
const PANEL = "rounded-2xl border border-gold-line bg-panel-gradient";

// Layout only for now: figures are samples and the buttons have no actions yet.
function Index() {
  const [tab, setTab] = useState<(typeof TABS)[number]>("Popular");

  return (
    <AppShell>
      <div className="-mx-1.5 -my-4 space-y-3.5">
        <h1 className="sr-only">Home</h1>
        <NetworkWarning />
        <HomeBanner />

        <section aria-label="Total balance">
          <div className="relative isolate aspect-[1200/287]">
            <img src={balanceBg.url} alt="" width={1200} height={287} decoding="async" className="absolute inset-0 -z-10 size-full" />
            <Wallet
              className="absolute top-[43.5%] left-[11.9%] aspect-square h-auto w-[8%] -translate-x-1/2 -translate-y-1/2 text-primary"
              aria-hidden="true"
            />
            <div className="absolute inset-y-0 left-[24%] flex flex-col justify-center">
              <p className="flex items-center gap-1.5 text-[11px] leading-tight text-muted-foreground">
                Total Balance
                <Eye className="size-3.5" aria-hidden="true" />
              </p>
              <p className="text-[1.35rem] leading-tight font-extrabold tracking-tight">$12,580.75</p>
              <p className="flex items-center gap-1 text-[11px] leading-tight font-semibold text-success">
                <ArrowUp className="size-3" aria-hidden="true" />
                +2.45% (24h)
              </p>
            </div>
          </div>
          <div className="mt-2.5 grid grid-cols-2 gap-2.5">
            <button
              type="button"
              className="flex h-12 items-center justify-center gap-2 rounded-full bg-gold-gradient text-sm font-bold text-primary-foreground shadow-gold transition-transform active:scale-[0.97]"
            >
              <Download className="size-[1.15rem]" aria-hidden="true" />
              Deposit
            </button>
            <button
              type="button"
              className="flex h-12 items-center justify-center gap-2 rounded-full border border-primary/60 bg-panel-gradient text-sm font-bold transition-transform active:scale-[0.97]"
            >
              <Upload className="size-[1.15rem] text-primary" aria-hidden="true" />
              Withdraw
            </button>
          </div>
        </section>

        <div className="grid grid-cols-5 gap-2">
          {QUICK.map(({ label, icon: Icon, to }) => {
            const body = (
              <>
                <Icon className="size-6 text-primary" aria-hidden="true" />
                <span className="max-w-full truncate">{label}</span>
              </>
            );
            return to ? (
              <Link key={label} to={to} className={QUICK_CLASS}>
                {body}
              </Link>
            ) : (
              <button key={label} type="button" className={QUICK_CLASS}>
                {body}
              </button>
            );
          })}
        </div>

        <section aria-labelledby="market-heading" className={PANEL}>
          <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-3.5 pt-3.5">
            <h2 id="market-heading" className="flex min-w-0 items-center gap-2 text-base font-bold">
              <BarChart3 className="size-5 shrink-0 text-primary" aria-hidden="true" />
              <span className="truncate">Market Overview</span>
            </h2>
            <Link to="/market" className="inline-flex items-center gap-1 text-sm font-semibold text-primary">
              View All
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="no-scrollbar mt-3 flex gap-1.5 overflow-x-auto px-3.5">
            {TABS.map((name) => (
              <button
                key={name}
                type="button"
                aria-pressed={tab === name}
                onClick={() => setTab(name)}
                className={`h-8 shrink-0 rounded-full px-3 text-xs font-semibold transition-colors ${
                  tab === name ? "bg-gold-gradient text-primary-foreground" : "bg-secondary text-muted-foreground"
                }`}
              >
                {name}
              </button>
            ))}
          </div>
          <ul className="mt-2.5 divide-y divide-border border-t border-border">
            {COINS.map((coin) => (
              <li
                key={coin.symbol}
                className="grid grid-cols-[auto_minmax(0,1fr)_auto_3.4rem_2.75rem] items-center gap-2.5 px-3.5 py-2.5"
              >
                <span
                  className={`flex size-9 items-center justify-center rounded-full text-lg leading-none font-bold text-foreground ${coin.color}`}
                  aria-hidden="true"
                >
                  {coin.glyph}
                </span>
                <span className="min-w-0">
                  <span className="block truncate text-sm leading-tight font-bold">{coin.symbol}</span>
                  <span className="block truncate text-xs leading-tight text-muted-foreground">{coin.name}</span>
                </span>
                <span className="text-right text-sm font-semibold tabular-nums">{coin.price}</span>
                <span className="text-right text-xs font-semibold text-success tabular-nums">{coin.change}</span>
                <svg viewBox="0 0 44 20" className="h-5 w-full text-success" fill="none" aria-hidden="true">
                  <path
                    d="M1 17 L8 13 L13 15 L21 8 L27 11 L34 6 L43 2"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </li>
            ))}
          </ul>
        </section>

        <button type="button" className="block w-full transition-transform active:scale-[0.99]">
          <img
            src={welcomeBonus.url}
            alt="Welcome Bonus 100%. Get up to 100% bonus on your first deposit. Claim now."
            width={830}
            height={187}
            loading="lazy"
            decoding="async"
            className="h-auto w-full"
          />
        </button>

        <section aria-labelledby="activity-heading" className={`${PANEL} px-3.5 py-3.5`}>
          <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3">
            <h2 id="activity-heading" className="flex min-w-0 items-center gap-2 text-base font-bold">
              <Zap className="size-5 shrink-0 fill-primary text-primary" aria-hidden="true" />
              <span className="truncate">Recent Activity</span>
            </h2>
            <button type="button" className="inline-flex items-center gap-1 text-sm font-semibold text-primary">
              View All
              <ArrowRight className="size-4" aria-hidden="true" />
            </button>
          </div>
          <ul className="mt-3 space-y-3">
            {ACTIVITY.map((item) => (
              <li key={item.title} className="grid grid-cols-[auto_minmax(0,1fr)_auto_auto] items-center gap-2.5 text-sm">
                <span className="flex size-6 items-center justify-center rounded-full bg-success text-success-foreground">
                  <ArrowDown className="size-3.5" aria-hidden="true" />
                </span>
                <span className="truncate font-medium">{item.title}</span>
                <span className="font-semibold text-success tabular-nums">{item.amount}</span>
                <span className="text-xs text-muted-foreground">{item.time}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </AppShell>
  );
}
