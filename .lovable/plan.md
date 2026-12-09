# Mock website manager and gallery viewer

## What you will get

- A polished full-screen Gallery viewer with large imagery, next/previous controls, keyboard and swipe navigation, zoom, download, photo counter, and a mobile-friendly layout.
- A dedicated **/admin** page with its own compact dashboard design, separate from the public website header and footer.
- Mock editing tools for site settings, Home and About copy, films, Updates stories, Gallery photos, and contact/social details.
- Add, edit, delete, reorder, show/hide, upload-preview, backup/import and reset actions where appropriate.
- Changes save in the current browser and appear on the public pages. A clear preview-mode notice explains that this is not secure live administration and does not sync between devices yet.
- Vercel configuration for application routes and hosted asset paths, followed by production-build and browser checks.

## Technical approach

- Add a shared browser-safe content store using the existing static records as defaults, with local browser persistence and JSON import/export.
- Keep the captured Home markup intact while moving editable copy into small shared components.
- Build the dashboard with existing React, TanStack Router and interface components; add no backend tables or live authentication in this mock version.
- Preserve all existing public URLs and current Gallery filtering behavior.
- Add focused tests for content persistence/validation and verify the main edit-to-public-page flow in Chromium on desktop and mobile.

## Later database connection

Lovable Cloud is connected and available for a later secure version with real admin login, shared storage and multi-device publishing. None of those live backend features will be represented as active in this mock dashboard.
