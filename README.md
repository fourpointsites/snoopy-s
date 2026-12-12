# Snoopy's Professional Auto Detailing

React + Vite site for an auto detailing business in Livermore, CA. Deploys to Vercel as-is.

## What is confirmed
Business name, Livermore CA, and phone (925) 352-6738 (given by the person building the site). Nothing else was verified,
so the site shows nothing else: no services list, prices, hours, ratings or reviews. Fill these in `src/data/business.js`
as the owner confirms them; each section appears automatically:

- `SERVICES`, `PRICES`, `FACTS`, `HOURS`, `ALSO_SERVING`, `email`, `instagram`, `facebook`, `yelp`
- Photos in `src/assets/photos/`: `hero` (wide, used as the hero background) and `gallery-1` ... `gallery-6` (4:3 works best). Real work only; before-and-after shots sell best.

## Contact form
Set one in Vercel env vars (see `.env.example`): `VITE_FORM_ENDPOINT` (e.g. a Formspree URL) or `VITE_CONTACT_EMAIL`.
With neither, the form copies the request and says "Nothing has been sent yet." It never fakes a submission.

## Commands
`npm install`, `npm run dev`, `npm run build`
