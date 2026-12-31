# GCC365 · Grace Community Center 365 / 365恩典社区关怀中心




A multilingual community resource website for newcomers and families, supporting English, Simplified Chinese and Traditional Chinese.




## Features
- Three-language interface, five grouped service areas, searchable service directory and service details
- Categorized links to official public-agency resources; planned events and volunteer inquiry
- Responsive navigation and planned community care, education and newcomer services




A static frontend with Cloudflare Pages Functions and D1 for aggregate page views, the community needs survey, consented contacts, and announcements. The page-view counter stores aggregate counts only; survey submissions may contain personal information and must never be committed to this public repository. Service areas are in planning; actual availability and professional qualifications must be confirmed.




## Run locally




From the repository root:




```sh
python3 -m http.server 8000
```




Open http://localhost:8000.




## Source files




- `index.html` — deployed page structure, SEO, hero, and static fallback content; check it together with `app.js` and `style.css` for synchronized copies
- `style.css` — responsive stylesheet
- `app.js` — language content, service directory, links and interactions
- `logo.svg` — current brand mark; do not replace without owner approval
- `community.webp` — legacy illustrative image; verify current references before changing or deleting it
- `functions/api/visits.js` — aggregate total and daily page views (Pacific time)
- `functions/_middleware.js` — returns a real 404 page for unknown paths
- `404.html` — not-found page (also served by the middleware)
- `robots.txt` — search crawler directives
- `sitemap.xml` — canonical indexable homepage




Production site: [gcc365.com](https://gcc365.com/). Cloudflare Pages is connected to the `main` branch and automatically deploys commits. The root `functions/` directory is deployed as Pages Functions. Build settings are managed in Cloudflare Pages and are not fully recorded in this repository; verify them in the Cloudflare dashboard after owner authorization instead of guessing. To update styles or scripts, check and synchronize any corresponding content in `index.html` in the same commit. Local static development requires no build step; visit counts are shown only on the production domain. The production D1 binding is `GCC365_STATS`. The database table is initialized with `CREATE TABLE IF NOT EXISTS pageviews (day TEXT PRIMARY KEY, views INTEGER NOT NULL DEFAULT 0 CHECK (views >= 0)) WITHOUT ROWID;`.




## Contributing




Use GitHub Issues to suggest improvements. Review all three languages, accessibility, and official resource links. Never commit credentials, private records, or service recipient information.




## Status and license




Early-stage public project. The original website source code and associated software documentation are available under the [MIT License](LICENSE). The existing illustrative image (community.webp), GCC365 name, logos and other brand assets are outside the scope of this software license and are not licensed by it. Third-party materials and linked resources remain subject to their own terms. The website provides general information and referrals, not individualized professional advice.




Contact: info@gcc365.com





## Maintenance handover

New maintainers and AI agents must read `AGENTS.md`, `HANDOVER.md`, and `MAINTENANCE.md` before changing this site. Do not put management keys in URLs, screenshots, logs, or this public repository.
