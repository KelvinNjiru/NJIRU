# NJIRU: Business, connected.

One technical partner in Nairobi to set up, connect and run your business.

**Website:** [njiru.co.ke](https://njiru.co.ke) · [WhatsApp](https://wa.me/254110156986) · [LinkedIn](https://www.linkedin.com/company/njiru-ke/) · [Facebook](https://www.facebook.com/share/1CoiTC2uhk/)

## Services

| Pathway | What it covers | Typical timeframe |
| --- | --- | --- |
| **ESTABLISH** | Registration and tax coordination, domain, business email, starter website, launch checklist | 1–2 weeks |
| **CONNECT** | Websites, online shops, M-Pesa Daraja checkout, office Wi-Fi and LAN | Web and M-Pesa 2–3 weeks; LAN 1–3 days |
| **SCALE** | Web apps, dashboards, Python automation, APIs, Linux, Docker, cloud | 2–6 weeks |
| **NJIRU CARE** | Fixes, updates, DNS and hosting renewals, backup checks | Monthly or agreed retainer |

Third-party costs are listed separately from NJIRU fees. Clients own their domain, code, accounts and passwords.

## The site

Static HTML, JavaScript and Tailwind CSS v3, hosted on GitHub Pages.

| File | Purpose |
| --- | --- |
| `index.html` | Home |
| `services.html` | Services |
| `pricing.html` | Packages and starting prices |
| `deliver.html` | How we deliver |
| `team.html` | Team and partners |
| `internships.html` | Internship plans and interest form |
| `demos.html` | Sample websites |
| `contact.html` | Contact form and FAQs |
| `shared.js` | Menu, forms, animations, WhatsApp chat, footer, night mode |
| `styles.css` | Compiled styles (do not edit by hand) |
| `input.css`, `tailwind.config.js` | Style sources |
| `og-image.png` | Link preview image |

## Leads

**Send request** on the contact page posts to a Google Apps Script, which saves the enquiry to a Google Sheet and sends an email alert. The script is kept in Google Apps Script, not in this repository. The WhatsApp and email buttons do not log anything.

## Run locally

```bash
python3 -m http.server 5500
```

Open `http://localhost:5500`.

## Change styles

```bash
npx tailwindcss@3.4.17 -i input.css -o styles.css --minify
```

## Publish

Pushing to `main` deploys the site. After changing `shared.js` or `styles.css`, raise the `?v=` number in the HTML files so browsers load the new copy.

© 2026 NJIRU. All rights reserved.
