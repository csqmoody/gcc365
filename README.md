# GCC365 · Grace Community Center 365 / 365恩典社区关怀中心




A multilingual community resource website for newcomers and families, supporting English, Simplified Chinese and Traditional Chinese.




## Features
- Three-language interface, five grouped service areas, searchable service directory and service details
- Categorized links to official public-agency resources; planned events and volunteer inquiry
- Responsive navigation and planned community care, education and newcomer services




A static frontend with a first-party aggregate page-view counter backed by Cloudflare Pages Functions and D1. No form submissions or personal visitor details are stored by the counter. Only the preferred language is saved locally. Service areas are in planning; actual availability and professional qualifications must be confirmed.




## Run locally




From the repository root:




```sh
python3 -m http.server 8000
```




Open http://localhost:8000.




## Source files




- `index.html` — standalone deployed page with inlined style and script to avoid stale mixed-asset versions
- `style.css` — synchronized editable copy of the inline responsive stylesheet
- `app.js` — synchronized editable copy of inline language content, service directory, links and interactions
- `community.webp, logo.svg` — archived previous illustration; not referenced by the current page
- `functions/api/visits.js` — aggregate total and daily page views (Pacific time)
- `functions/_middleware.js` — returns a real 404 page for unknown paths
- `404.html` — not-found page (also served by the middleware)
- `robots.txt` — search crawler directives
- `sitemap.xml` — canonical indexable homepage




Production site: [gcc365.com](https://gcc365.com/). Cloudflare Pages is connected to the `main` branch and automatically deploys commits. The build copies `index.html`, `404.html`, `style.css`, `app.js`, `community.webp`, `robots.txt`, and `sitemap.xml` into `dist/`; the root `functions/` directory is deployed as Pages Functions. To update the styles or app script, update their editable copies and synchronize the corresponding inline blocks in `index.html` in the same commit. Local static development requires no build step; visit counts are shown only on the production domain. The production D1 binding is `GCC365_STATS`. The database table is initialized with `CREATE TABLE IF NOT EXISTS pageviews (day TEXT PRIMARY KEY, views INTEGER NOT NULL DEFAULT 0 CHECK (views >= 0)) WITHOUT ROWID;`.




## Contributing




Use GitHub Issues to suggest improvements. Review all three languages, accessibility, and official resource links. Never commit credentials, private records, or service recipient information.




## Status and license




Early-stage public project. The original website source code and associated software documentation are available under the [MIT License](LICENSE). The existing illustrative image (community.webp), GCC365 name, logos and other brand assets are outside the scope of this software license and are not licensed by it. Third-party materials and linked resources remain subject to their own terms. The website provides general information and referrals, not individualized professional advice.




Contact: info@gcc365.com





Survey stats: GET /api/survey?key=SURVEY_ADMIN_KEY (key set in Cloudflare Pages env vars).
