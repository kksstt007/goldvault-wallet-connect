import { useState } from "react";
import { CalendarDays, Check, Coins, Copy, Crown, User, Wallet } from "lucide-react";
import cardBg from "@/assets/profile-card-bg.webp.asset.json";
import { useWallet } from "@/lib/wallet-context";

function shortAddress(address: string) {
  return address.length > 16 ? `${address.slice(0, 5)}…${address.slice(-3)}` : address;
}

/** Profile header card. Only the wallet address is real; the rest is display-only until accounts exist. */
export function ProfileCard() {
  const { address } = useWallet();
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    if (!address) return;
    try {
      await navigator.clipboard.writeText(address);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard is unavailable; the address stays visible to copy by hand.
    }
  };

  return (
    <section
      aria-label="Account"
      className="relative isolate flex aspect-[1080/529] flex-col justify-between overflow-hidden rounded-[3.2%/6.5%] bg-ink p-2.5 shadow-gold min-[390px]:p-3.5"
    >
      <img
        src={cardBg.url}
        alt=""
        width={1080}
        height={529}
        fetchPriority="high"
        decoding="async"
        className="absolute inset-0 -z-10 size-full"
      />

      <div className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-3.5">
        <div className="relative shrink-0">
          <div className="flex size-[4.25rem] items-center justify-center rounded-full border-2 border-primary bg-ink/80">
            <User className="size-9 text-primary" aria-hidden="true" />
          </div>
          <span className="absolute -right-1 -bottom-1 rounded-full bg-gold-gradient px-1.5 py-0.5 text-[9px] leading-none font-extrabold text-primary-foreground">
            VIP
          </span>
        </div>

        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <h1 className="truncate text-xl leading-tight font-extrabold tracking-wide">GV000001</h1>
            <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-gold-gradient px-2 py-0.5 text-[11px] font-bold text-primary-foreground">
              <Crown className="size-3" aria-hidden="true" />
              VIP 1
            </span>
          </div>
          <p className="truncate text-xs text-muted-foreground">@GoldVaultUser</p>
          <span className="mt-1.5 inline-flex items-center gap-1.5 rounded-full bg-success/25 px-2.5 py-0.5 text-xs font-semibold text-foreground">
            <span className="size-2 rounded-full bg-success" aria-hidden="true" />
            Active
          </span>
        </div>
      </div>

      <dl className="grid grid-cols-[auto_auto_minmax(0,1fr)] divide-x divide-gold-line rounded-xl border border-gold-line bg-ink/75 py-2">
        <div className="flex min-w-0 items-center gap-1 px-1.5 min-[390px]:gap-1.5 min-[390px]:px-2.5">
          <Wallet className="size-3.5 shrink-0 text-primary" aria-hidden="true" />
          <div className="min-w-0">
            <dt className="text-[10px] leading-tight text-muted-foreground">Wallet Address</dt>
            <dd className="flex items-center gap-1 text-[11px] leading-snug font-semibold whitespace-nowrap">
              <span title={address ?? undefined}>
                {address ? shortAddress(address) : "—"}
              </span>
              <button
                type="button"
                onClick={copy}
                aria-label={copied ? "Address copied" : "Copy wallet address"}
                className="relative shrink-0 text-primary after:absolute after:-inset-3"
              >
                {copied ? <Check className="size-3" aria-hidden="true" /> : <Copy className="size-3" aria-hidden="true" />}
              </button>
            </dd>
          </div>
        </div>
        <div className="flex min-w-0 items-center gap-1 px-1.5 min-[390px]:gap-1.5 min-[390px]:px-2.5">
          <CalendarDays className="size-3.5 shrink-0 text-primary" aria-hidden="true" />
          <div className="min-w-0">
            <dt className="text-[10px] leading-tight text-muted-foreground">Joined At</dt>
            <dd className="text-[11px] leading-snug font-semibold whitespace-nowrap">Dec 16, 2026</dd>
          </div>
        </div>
        <div className="flex min-w-0 items-center gap-1 px-1.5 min-[390px]:gap-1.5 min-[390px]:px-2.5">
          <Coins className="size-3.5 shrink-0 text-primary" aria-hidden="true" />
          <div className="min-w-0">
            <dt className="text-[10px] leading-tight text-muted-foreground">Balance</dt>
            <dd className="truncate text-xs leading-snug font-extrabold text-primary">0.00 USDT</dd>
          </div>
        </div>
      </dl>
    </section>
  );
}
