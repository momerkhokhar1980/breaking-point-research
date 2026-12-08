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
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules

- All inquiry emails are built with `buildMailto` / `inquiryBrief` in `src/lib/site.ts` (primary inbox as recipient, lead on CC); never hand-write a `mailto:`. Why: one place controls recipients and the brief format.
- Topic, skill and framework mentions link through `TargetLink` / `TopicBadge` (`src/components/site/TargetLink.tsx`) so they deep-link into the catalog (`/training` search params `q`, `cat`, `tier`, `program`) or an advisory section hash. Why: keeps deep links consistent.
- Catalog and advisory content live in `src/lib/catalog.ts` and `src/lib/advisory.ts`; pages read from them. Why: single source for programs and scope ids.
- Photos open through `ZoomImage` (click-to-enlarge); image metadata lives in `src/lib/images.ts`, files are CDN pointers in `src/assets`. Why: every photo gets the lightbox and reserved space.
- Brand rule: FlexiHR is never mentioned anywhere on the site.
- HR dashboard visuals render through `DashboardBand` (`src/components/site/DashboardBand.tsx`), which always labels them as illustrative sample figures. Why: the dashboards are generated illustrations, not client results.
- Wealth & Finance award wording and links follow the official winner page constant `WF_WINNER_URL` in `src/routes/insights-awards.tsx`. Why: award claims must match the verifiable source.
- Each `IMAGES` picture is used in exactly one place across the site (brand marks `logo` and `wfMark` excepted); `src/test/images.test.ts` enforces it. Why: the owner does not want repeated pictures.
- Reader questions and the "what happens next" steps live in `src/lib/faq.ts`, the reply time in `SITE.replyTime`; pages show them through `Faq`, `NextSteps` and `ContactPrompt` (`src/components/site/ContactPath.tsx`), and every page except Contact ends with a contact prompt. Why: one source for answers and the reply promise.
- Site pictures are only photos the owner supplies; never generate pictures for the site. Why: the owner declined created pictures.

- Shared theme colors, gradients and shadows stay in `src/styles.css`; components use semantic tokens. Why: one theme change reaches every page without changing content or behavior.
