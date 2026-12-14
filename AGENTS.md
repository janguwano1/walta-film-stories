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

- Preserve imported page markup and interactions in each route file, with source styles and assets separate, to retain capture fidelity.
- Override captured hero sizing and button wrapper display in the repair stylesheet so source grid rules cannot stretch the hero or separate its actions.
- Keep Works slide actions in the slideshow's slide records and render only the active action, so image changes and their buttons stay synchronized.
- Add the Updates heading within the captured Works grid during tree repair; retain existing news items rather than duplicating them in a new section.

- Render home awards outside the captured vision grid and the contribution introduction inside its own section, so imported grid positions cannot reorder these bands.

- Keep secondary-page navigation and footer in the root shell, using the Home-matched header; the imported Home retains its captured shell for fidelity.
- Keep verified profile and filmography data shared across the about, projects and contact pages (the résumé page was removed; /resume redirects Home) to prevent conflicting credits.
- Scope streaming-catalogue styles to the Projects page; keep previews in the existing film grid and use shared film records so visual effects do not alter other pages or invent viewing access.
- Keep Updates image-led news styles scoped to its page and reuse the film artwork map, so news and movie imagery stay consistent without affecting Home.
- Contact and event enquiries compose email drafts through the official public email address; never show them as delivered or bookings as confirmed.
- Preserve the legacy captured gallery markup in its route while rendering the curated gallery from shared photo records, keeping the existing URL working.
- Keep Home Vision copy in one shared component for both captured device layouts, so profile facts cannot diverge.

- Render verified social accounts from one shared list in Home tree repair, Contact and the shared footer so captured links cannot diverge.
- Keep the Home closing video in one browser-safe component with muted inline looping and a pause control; honor reduced-motion preferences.
- The /admin dashboard is intentionally a mock: shared content lives in SiteContentProvider and persists to browser storage until the user asks to connect live authentication and database publishing; never present it as secure multi-device administration.
- Books & Scripts (/books-scripts) shows plain CSS placeholders until real titles arrive; the owner does not want AI-generated covers.
- /admin renders outside the public header/footer shell (__root isAdmin) so the dashboard has its own layout.
