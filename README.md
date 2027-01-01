# Portfolio

Needs Node.js 22 or newer.

    npm install
    npm run dev      # http://localhost:3000

Production check: `npm run build`. Screenshots go in `public/images`; the resume is `public/resume/resume.pdf`.

Edit your details in `src/data/portfolio.ts`.

## Contact form
Copy `.env.example` to `.env.local` and add a Resend API key. Sign up to Resend with
the same email as in `src/data/portfolio.ts` (the test sender only delivers to it).

## Deploy on Vercel
1. Push this folder to a GitHub repo.
2. On vercel.com: Add New > Project > import the repo.
3. Add `RESEND_API_KEY` and `NEXT_PUBLIC_SITE_URL` in Environment Variables, then Deploy.
