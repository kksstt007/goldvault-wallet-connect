type Props = { className?: string };

/** Gold ingot mark; the same artwork as public/favicon.svg. */
export function GoldVaultMark({ className }: Props) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <rect width="64" height="64" rx="14" className="fill-card" />
      <path
        d="M14 44 L22 20 H42 L50 44 Z"
        fill="none"
        className="stroke-primary"
        strokeWidth="3.5"
        strokeLinejoin="round"
      />
      <path d="M20 36 H44" className="stroke-primary" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

export function GoldVaultLogo() {
  return (
    <div className="flex min-w-0 items-center gap-2.5">
      <GoldVaultMark className="size-9 shrink-0" />
      <div className="min-w-0 leading-none">
        <div className="truncate font-display text-xl font-semibold tracking-wide text-primary">
          GoldVault
        </div>
        <div className="mt-1 text-[10px] font-semibold uppercase tracking-[0.28em] text-muted-foreground">
          Exchange
        </div>
      </div>
    </div>
  );
}
