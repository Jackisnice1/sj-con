# SJ Construction

Portfolio + lead generation site built with Next.js 14, Tailwind CSS, and TypeScript. Ready to deploy to Vercel.

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Deploying to Vercel

1. Push this repo to GitHub
2. Go to [vercel.com/new](https://vercel.com/new) and import the repo
3. Vercel auto-detects Next.js — just click **Deploy**
4. Add your custom domain in Vercel → Settings → Domains

No environment variables needed for the mailto setup.

## Editing Content

**All text, contact info, services, projects, and testimonials live in one file:**

```
lib/config.ts
```

### Change your phone, email, or business info
Edit the `site` object at the top of `lib/config.ts`.

### Add a new portfolio project
1. Add your image to `public/images/` (or use a hosted URL)
2. Add a new entry to the `projects` array in `lib/config.ts`:

```ts
{
  slug: "your-project",
  title: "Project Name",
  category: "Custom Home",       // or Remodel, Addition, Commercial
  location: "City, State",
  year: "2024",
  description: "Short project description.",
  image: "/images/your-photo.jpg",  // or remote URL
}
```

### Add or remove services
Edit the `services` array in `lib/config.ts`.

### Edit testimonials
Edit the `testimonials` array in `lib/config.ts`.

### Change navigation links
Edit the `nav` array in `lib/config.ts`.

## Project Structure

```
app/
  layout.tsx          ← site-wide wrapper, fonts, header/footer
  page.tsx            ← home page sections
  portfolio/page.tsx  ← full portfolio page
  book/page.tsx       ← booking form page
  globals.css         ← base styles
components/
  Header.tsx          ← top navigation
  Footer.tsx          ← footer
  BookingForm.tsx     ← contact form (mailto)
lib/
  config.ts           ← ALL editable content lives here
public/
  images/             ← drop project photos here
tailwind.config.ts    ← colors, fonts, theme
```

## Customization

### Change colors
Edit `tailwind.config.ts` → `theme.extend.colors`. The accent gold is `accent.DEFAULT`.

### Change fonts
Edit `app/layout.tsx` — currently uses **Fraunces** (display serif) and **Inter** (body). Swap to any Google Font.

### Upgrade the form later
The booking form currently opens the user's email client via `mailto:`. When you're ready for an inbox-ready API:

1. Sign up for [Resend](https://resend.com) (free tier is generous)
2. Replace the `handleSubmit` in `components/BookingForm.tsx` to POST to a new API route (`app/api/book/route.ts`)
3. Add `RESEND_API_KEY` to Vercel environment variables

## Tech Stack

- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS**
- Google Fonts via `next/font`
- Image optimization via `next/image`
