# AI Local Website Agency — Coded Funnel

A real coded marketing funnel for the **AI Local Website Agency** course.

> **This funnel is a real coded website built with AI, deployed on Vercel, and connected to a course/community hosted in Skool.**

- **Public funnel:** this website (Next.js → GitHub → Vercel).
- **Paid course + community:** hosted in **Skool** (the funnel links out to it).

**Funnel flow:** Short-form content → Free Checklist Landing Page → Email capture → Thank-You Page → Skool Offer Page.

---

## Tech Stack

- **Next.js (App Router)** + **React** — a simple modern stack that deploys to Vercel with zero config.
- **Plain CSS** (`app/globals.css`) — no build tooling to learn.
- No backend yet. The email form is a **placeholder** that redirects to `/thank-you`.

---

## Pages

| Route | File | Purpose |
|-------|------|---------|
| `/` | `app/page.js` | Lead magnet landing page + email capture |
| `/thank-you` | `app/thank-you/page.js` | Delivers the checklist + introduces Skool |
| `/offer` | `app/offer/page.js` | Skool sales / course offer page |

## Reusable Components (`/components`)

- `CTAButton.js` — buttons (primary/secondary, internal or external)
- `EmailCaptureForm.js` — name + email form (placeholder → `/thank-you`)
- `ModuleList.js` — the 9 course modules
- `FAQ.js` — FAQ accordion
- `OfferCard.js` — pricing / offer card
- `Header.js`, `Footer.js` — shared layout

## Content & Config (`/lib`)

- **`lib/config.js`** — ⭐ your placeholder links live here (checklist, Skool, email).
- `lib/content.js` — page copy (modules, benefits, pricing, FAQ) from the course assets.

---

## Requirements

This funnel uses Next.js 16, which requires Node.js 20.9 or newer.

Check your Node version:

```
node -v
```

If your version is below 20.9, install the latest LTS version of Node.js from nodejs.org, then close and reopen your terminal before running the project again.

**Troubleshooting:** If `npm install` or `npm run dev` fails with a Node version error, update Node.js, reopen your terminal, then run:

```
npm install
npm run dev
```

---

## 1) Run It Locally

You need **Node.js** installed (nodejs.org → LTS). Then, from inside this `funnel/` folder:

```
npm install
npm run dev
```

Open the link it prints (usually **http://localhost:3000**). Click through the flow:
landing → submit the form → `/thank-you` → `/offer`. Stop the server with **Ctrl + C**.

---

## 2) Change the Checklist Download Link

Open **`lib/config.js`** and edit:

```js
checklistDownloadUrl: "#", // PLACEHOLDER — checklist download
```

Replace `"#"` with your real file link (a Google Drive share link, a PDF placed in `/public`,
or your email tool's download URL). Used by the **Download the Free Checklist** button on `/thank-you`.

---

## 3) Change the Skool Link

In the same **`lib/config.js`**, edit:

```js
skoolUrl: "https://www.skool.com/", // PLACEHOLDER — Skool link
```

Replace it with your real Skool community/waitlist URL. It powers every
**Join the Skool Waitlist** / **Enter the Skool Community** button and the header link.

---

## 4) Connect the Real Email Form Later

Right now the form **does not save emails** — it just redirects to `/thank-you`, which is fine for launching.

When you're ready to collect emails for real, open **`components/EmailCaptureForm.js`** and follow the
commented instructions. Pick ONE tool:

- **Tally** or **Airtable** (easiest) — embed their form, or point the form at it.
- **ConvertKit / MailerLite** — set `emailFormEndpoint` in `lib/config.js`, then `POST` the form
  data in `handleSubmit` before redirecting (example code is in the component comments).

---

## 5) Deploy to Vercel

**Push to GitHub first** (from inside this `funnel/` folder). Create a new **empty** repo on
github.com, copy its URL, then:

```
git init
git add .
git commit -m "Initial funnel build"
git branch -M main
git remote add origin [PASTE_GITHUB_REPO_URL_HERE]
git push -u origin main
```

**Then deploy:**

1. Go to **vercel.com** → log in with GitHub.
2. **Add New… → Project** → **Import** this repo.
3. Vercel auto-detects Next.js — leave the defaults → **Deploy**.
4. Grab your live link (e.g., `your-funnel.vercel.app`) — **put it in your content bio.**

**To update later:** edit → `npm run dev` to preview →
```
git add .
git commit -m "Updated funnel"
git push
```
Vercel auto-redeploys in about a minute.

---

## Ethics (built into the copy)

No fake testimonials, no fake income claims, no fake client results. Demo examples are clearly
labeled. Wording stays honest: *learn the system*, *build the skill*, *work toward your first client*.

---

## Where the Copy Came From

This funnel reuses the course assets:
- `../assets/funnel-and-skool-pages.md` (page strategy & copy)
- `../assets/lead-magnet-website-audit-checklist.md` (the 7 points)
- `../assets/sales-page.md` (offer + FAQ)
- `../assets/pricing-packages.md` (service pricing)
- `../course-outline.md` (module list)

For the step-by-step lesson on building a funnel like this, see
`../modules/module-3-ai-coded-websites-github-vercel.md` → **Lesson 3.16**.
