# JRB Public Portal (Next.js)

Next.js (App Router, TypeScript) conversion of the static `index_1.html` public portal for the
Joint Revenue Board "Report Illegal Roadblock" site. The UI is unchanged: same markup, Tailwind
classes and custom CSS as the HTML file.

## Run

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

Copy the JRB logo to `public/cropped-jrb-logo.png` (the header expects it).

## Stack notes

- Next.js + React + TypeScript, `src/` directory, `@/*` import alias.
- **Tailwind CSS is pinned to v3.4** (`tailwindcss@3.4.17`) because the original HTML used the v3
  CDN. Tailwind v4 renders some classes differently (e.g. `shadow-sm`, default borders), so do not
  upgrade without checking the UI.
- Custom CSS from the HTML (`.hero`, `.step-badge`, drop-down rules, input/button styles) lives
  unchanged in `src/app/globals.css`. Brand colours (`jrb-50` to `jrb-900`) are in `tailwind.config.ts`.

## Structure

```
src/app/layout.tsx              html/body shell, title, globals.css
src/app/page.tsx                renders <Portal />
src/components/Portal.tsx       view state (report / receipt / status), in-memory reports
src/components/TopBar.tsx, Header.tsx, Hero.tsx, Footer.tsx
src/components/ReportForm.tsx   report form (state/LGA, GPS, armed + weapon, actor, evidence)
src/components/Receipt.tsx      submission receipt
src/components/StatusLookup.tsx status lookup + result card
src/data/locations.ts           sample states/LGAs (full list is seeded in the Laravel backend)
src/data/reports.ts             seeded demo report RB-20268841 / 02013303366
src/lib/format.ts               normalizePhone, generateReference
src/types/report.ts             Report, CaseInfo, StateLocation types
```

## Behaviour

- Same as the HTML: all three views stay mounted and are toggled with the `hidden` class, so form
  input survives tab switches. Reports live in React state only (lost on refresh).
- The form also stores `weapon_type`, `weapon_other_details`, `roadblock_actor` and
  `roadblock_actor_details` on the in-memory report. They are not displayed anywhere yet.
- The two drop-downs (weapon follow-up, roadblock description) are CSS-only using `:has()`.

## Next steps

1. Replace the in-memory store with API calls to the Laravel backend (intakes + cases).
2. Show the new actor/weapon fields on the receipt and status pages.
3. Load the full 37 states / 774 LGAs from the backend instead of `src/data/locations.ts`.