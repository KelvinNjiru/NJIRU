# NJIRU: Business, connected.

**One technical partner in Nairobi to set up, connect and run your business.**
Find us here: [njiru.co.ke](https://njiru.co.ke).


NJIRU builds business websites, integrates M-Pesa Daraja payments, sets up office networks and Wi-Fi, and automates work with Python and cloud systems. Registration, tax, internet and hardware needs are coordinated with third-party partners, and their costs are listed separately from our fees.

## Who we help

SMEs, retail and e-commerce, clinics and offices, schools and early-stage ventures. Common problems we take on:

- Checking M-Pesa screenshots by hand
- Customers who can only find you through WhatsApp and referrals
- Office Wi-Fi that drops in parts of the building
- Figures retyped into spreadsheets every week
- Starting a business without knowing the order of steps
- A system whose original developer is no longer available

## Services

| Pathway | What it covers | Typical timeframe |
| --- | --- | --- |
| **ESTABLISH** | Registration and tax coordination, domain, business email, starter website, WhatsApp Business, Google Business Profile, launch checklist | 1–2 weeks |
| **CONNECT** | Websites, online shops, M-Pesa Daraja checkout and reconciliation, office Wi-Fi, LAN, routers, ISP coordination | Web and M-Pesa 2–3 weeks; LAN 1–3 days |
| **SCALE** | Web apps, internal tools, dashboards, Python automation, APIs, Linux, Docker, cloud, monitoring | 2–6 weeks |
| **NJIRU CARE** | Fixes, updates, DNS and hosting renewals, troubleshooting, backup checks | Monthly or agreed retainer |

You can also hire us for a single job.

## Office networks

For slow or dropping Wi-Fi, we check the internet line, coverage, equipment, cabling and security before recommending changes. You receive findings in plain English, a network diagram, a priced plan and a handover record.

## How we work

1. **Discover:** review your setup, goals and bottlenecks.
2. **Scope:** agree deliverables, tools and who owns each task.
3. **Quote:** list our fees apart from third-party costs.
4. **Build and test:** you try the work before launch.
5. **Handover and care:** you receive code, logins and notes, with optional ongoing support.

## Our principles

- **No lock-in.** You own your domain, source code, cloud accounts and admin passwords.
- **Scoped before built.** Deliverables, external fees and timelines are written down first.
- **Documented.** Clean code, labelled configurations and plain-English handover notes.
- **Built for local conditions.** M-Pesa-first payments, light websites for mobile networks and resilient office networks.

## Costs

Government and statutory fees, partner fees, internet plans, hardware, domains and hosting renewals are listed separately from NJIRU service fees. Changes requested mid-project are written up with their cost and timeline effect for your approval.

## Internships

**Opening soon**, once there are client projects for interns. A planned part-time remote programme for students and early-career builders in Nigeria: 15 hours a week. Registering interest is free.

| Track | Work |
| --- | --- |
| Software Development | Websites, M-Pesa sandbox integrations, webhooks, Python automation |
| Network and Cloud Infrastructure | Wi-Fi and LAN plans, Linux, Docker, backups, monitoring |

Register your interest on the Internships page.

## This repository

The NJIRU website, built with HTML, JavaScript and Tailwind CSS.

| File | Purpose |
| --- | --- |
| `index.html` | Home |
| `services.html` | Services |
| `deliver.html` | How we deliver |
| `team.html` | Team message and partners |
| `internships.html` | Internship programme and interest form |
| `contact.html` | Contact form and FAQs |
| `demos.html` | Live sample websites |
| `demo.html` | Shop order demo |
| `shared.js` | Menu, forms, FAQs and animations |
| `styles.css` | Compiled Tailwind styles |

### Site features

- Page transitions, scroll-in blocks and hover effects, reduced or switched off for visitors who prefer less motion
- Contact form that prepares a WhatsApp or email message
- Grouped FAQs, linked from every footer
- Internship interest form (the programme is not yet open)

### Run it locally

```bash
python3 -m http.server 5500
```

Then open `http://localhost:5500`.

### Editing styles

`styles.css` is compiled. A Tailwind class that isn't already in it has no effect until the file is rebuilt with Tailwind CSS v3, using `tailwind.config.js` and `input.css`:
`npx tailwindcss@3.4.17 -i input.css -o styles.css --minify`.

## Contact

[WhatsApp](https://wa.me/254110156986) · Nairobi, Kenya

© 2026 NJIRU. All rights reserved.
