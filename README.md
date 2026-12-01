<<<<<<< HEAD
# Muhammad Faizan — Portfolio

Professional portfolio for Muhammad Faizan, PHP & Laravel Backend Developer. Built with Next.js App Router, TypeScript, Tailwind CSS, and Lucide icons.

## Local development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`. The profile image is at `public/images/profile.webp`; replace it with another image using the same filename. The resume belongs at `public/resume/Muhammad_Faizan_Resume.pdf`. Update social links in `src/config/site.ts` only.

## Contact form / Resend

Copy `.env.example` to `.env.local`, then set `RESEND_API_KEY`, `CONTACT_EMAIL`, and a verified `CONTACT_FROM_EMAIL`. Create a Resend account, generate an API key, and verify the sender domain/address in Resend. The form uses `POST /api/contact`, validates with Zod, includes a honeypot, and uses the visitor email as Reply-To. Without these variables it returns an honest configuration error and the direct email link remains available.

## Production

```bash
npm run build
npm start
```

Deploy directly to Vercel; set the same environment variables in Project Settings → Environment Variables, then redeploy. Keep `RESEND_API_KEY` server-only and never commit `.env.local`.
=======
# porftfolio
>>>>>>> cc727514343b461f9afa1f84f58714f76fd84a5c
