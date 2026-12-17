import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowLeftRight, House, LineChart, User } from "lucide-react";
import { GoldVaultLogo } from "@/components/GoldVaultLogo";
import { WalletPanel } from "@/components/WalletPanel";
import { useWallet } from "@/lib/wallet-context";

const NAV = [
  { to: "/", label: "Home", icon: House },
  { to: "/market", label: "Market", icon: LineChart },
  { to: "/trade", label: "Trade", icon: ArrowLeftRight },
  { to: "/profile", label: "Profile", icon: User },
] as const;

/** Page frame. Until the wallet is connected every page shows the connect screen and no navigation. */
export function AppShell({ children }: { children: ReactNode }) {
  const { status, address } = useWallet();
  const connected = status === "connected" && Boolean(address);

  return (
    <div className={`flex min-h-dvh flex-col ${connected ? "pb-[4.5rem]" : ""}`}>
      <header className="border-b border-border">
        <div className="mx-auto grid max-w-5xl grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-5 py-3">
          <GoldVaultLogo />
          <span className="inline-flex items-center gap-2 rounded-full border border-gold-line px-3 py-1.5 text-xs font-semibold text-foreground">
            <span className="size-2 rounded-full bg-success" aria-hidden="true" />
            TRON Mainnet
          </span>
        </div>
      </header>

      {connected ? (
        <main className="flex-1 px-5 py-8">
          <div className="mx-auto w-full max-w-md">{children}</div>
        </main>
      ) : (
        <main className="flex flex-1 items-start justify-center px-5 py-10 sm:items-center sm:py-16">
          <div className="w-full max-w-md">
            <p className="mb-4 text-center text-[11px] font-semibold uppercase tracking-[0.32em] text-primary">
              Premium Gold Trading
            </p>
            <WalletPanel />
          </div>
        </main>
      )}

      <footer className="border-t border-border px-5 py-5 text-center text-xs text-muted-foreground">
        © GoldVault Exchange · Connection only reads your wallet address. No funds are moved.
      </footer>

      {connected && (
        <nav
          aria-label="Main"
          className="fixed inset-x-0 bottom-0 z-10 border-t border-border bg-card pb-[env(safe-area-inset-bottom)]"
        >
          <div className="mx-auto grid max-w-md grid-cols-4">
            {NAV.map(({ to, label, icon: Icon }) => (
              <Link
                key={to}
                to={to}
                activeOptions={{ exact: true }}
                className="flex min-h-[4.25rem] flex-col items-center justify-center gap-1 text-xs font-semibold transition-colors"
                activeProps={{ className: "text-primary" }}
                inactiveProps={{ className: "text-muted-foreground hover:text-foreground" }}
              >
                <Icon className="size-5" aria-hidden="true" />
                {label}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </div>
  );
}
