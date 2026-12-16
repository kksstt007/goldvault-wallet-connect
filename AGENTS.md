<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules
- Wallet: TRON via `@tronweb3/tronwallet-adapter-imtoken` only, wrapped in `src/lib/use-imtoken-wallet.ts`; no WalletConnect/Reown/QR. Why: product requires imToken's native injected wallet.
- The adapter SDK is loaded with dynamic `import()` inside effects/handlers, never statically from a route. Why: it reads `window` and would break SSR.
- Adapter is created with `openUrlWhenWalletNotFound: false` and `openAppWithDeeplink: false`; the UI shows its own "open in imToken" guidance. Why: avoid surprise redirects on click.
- Network rules (Mainnet-only check) live in browser-safe `src/lib/tron-network.ts` with tests in `src/test/`. Why: testable without the SDK.
- Single dark theme: brand palette tokens in `src/styles.css` `:root`, `<html class="dark">`. Why: brand is navy/gold only.
- Wallet state is one `WalletProvider` in `__root.tsx`, read with `useWallet()` from `src/lib/wallet-context.tsx`; never call `useImTokenWallet` in a page. Why: one adapter instance must survive page changes.
- Every page renders inside `AppShell`, which shows the connect screen instead of the page (and hides navigation) until the wallet is connected. Why: nothing is usable without a wallet.
