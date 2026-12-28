# RegalLogix

One-page site for https://regallogix.com. React, Vite and Tailwind, hosted on Vercel.

```bash
npm install
npm run dev      # local site (the form's /api/contact only runs on Vercel)
npm run build    # writes dist/, with the home page pre-rendered into index.html
```

## Before launch

Facts and links are in `src/site.ts`. Search for `TODO` to find what needs a real value: price, city, photo and the
"What is included" list in `src/pages/Landing.tsx`.

## Contact form

`api/contact.ts` emails enquiries to ahmad@regallogix.com through [Resend](https://resend.com). In Vercel, set:

- `RESEND_API_KEY` (required). Without it, visitors are told the message was not sent and offered WhatsApp or email.
- `LEADS_FROM` (optional), once regallogix.com is verified in Resend.

## Routing

`vercel.json` serves `app.html` for any route that is not a file or an API call. `/about`, `/contact`, `/portfolio` and
`/careers` are old URLs that go to the matching section of the home page.
