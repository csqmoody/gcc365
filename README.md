# GCC365 · Grace Community Center / 恩典社区关怀中心

A multilingual community resource website for newcomers and families, supporting English, Simplified Chinese and Traditional Chinese.

## Features
- Three-language interface, searchable service directory and service details
- Links to official public-agency resources
- Responsive navigation and planned community care, education and newcomer services

A static website without dependencies, APIs, analytics, submissions or server-side storage. Only the preferred language is saved locally. Service areas are in planning; actual availability and professional qualifications must be confirmed.

## Run locally

From the repository root:

```sh
python3 -m http.server 8000
```

Open http://localhost:8000.

## Source files

- `index.html` — page structure
- `style.css` — responsive design
- `app.js` — language content, service directory, resource links and interactions
- `community.webp` — existing illustrative website image

Production site: [gcc365.pages.dev](https://gcc365.pages.dev/). Cloudflare Pages is connected to the `main` branch and automatically deploys commits. The build copies `index.html`, `style.css`, `app.js`, and `community.webp` into `dist/`; only that output is published. Local development requires no build step.

## Contributing

Use GitHub Issues to suggest improvements. Review all three languages, accessibility, and official resource links. Never commit credentials, private records, or service recipient information.

## Status and license

Early-stage public project. The original website source code and associated software documentation are available under the [MIT License](LICENSE). The existing illustrative image (community.webp), GCC365 name, logos and other brand assets are outside the scope of this software license and are not licensed by it. Third-party materials and linked resources remain subject to their own terms. The website provides general information and referrals, not individualized professional advice.

Contact: info@gcc365.com
