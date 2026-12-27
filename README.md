# P&P Associates – Chartered Accountants

Static website for **P&P Associates**, Pulivendula, Andhra Pradesh.
Plain HTML / CSS / JS — no build step. `index.html` is at the root.

## Pages & files
- `index.html` — Home, About, Services (6), Industries, Why Choose, Insights, Contact
- `privacy.html`, `terms.html`
- `styles.css`, `script.js`
- `assets/pp-logo-icon.png` — approved P&P logo (also favicon)
- `sitemap.xml`, `robots.txt`, `vercel.json`

## Contact form
The form posts to Web3Forms (access key in index.html), delivering to ppassociates64@gmail.com
- **One-time activation:** after the first submission, open the “Activate Form”
  email sent to ppassociates64@gmail.com (check spam) and click the link.
  After that, enquiries arrive by email directly.

## Deploy free on Vercel (from GitHub)
1. Create a GitHub repository named **`pp-associates-website`** (public or private).
2. Push this folder to it:
   ```bash
   cd pp-associates-website
   git init
   git add .
   git commit -m "P&P Associates website"
   git branch -M main
   git remote add origin https://github.com/<your-username>/pp-associates-website.git
   git push -u origin main
   ```
3. Go to [vercel.com](https://vercel.com) → **Add New → Project** → import
   `pp-associates-website`.
4. Framework preset: **Other**. Build command: *(leave empty)*.
   Output directory: *(leave empty / root)*. Click **Deploy**.
5. You get a free public URL like `https://pp-associates-website.vercel.app`.

## Connect a custom domain later
Vercel project → **Settings → Domains** → add your domain → update the DNS
records at your registrar as Vercel shows. HTTPS is automatic.
After connecting a domain, update the URLs in `sitemap.xml` and `robots.txt`.

## Edit content
Edit `index.html` directly (firm details, services, hours), commit and push —
Vercel redeploys automatically.

## Firm details used
- Founder: CA Lakshmi Prasanna Duggasani · 4 years experience
- Specialisations: Accounting, Taxation, Auditing, Financial Advisory
- 5/6/67, Bogudupalli, Pulivendula, Andhra Pradesh – 516390
- Phone / WhatsApp: +91 86398 51647 · ppassociates64@gmail.com
- Hours: Monday–Sunday, 8:00 AM–8:00 PM IST
- Instagram: https://www.instagram.com/pp_associates_/
- LinkedIn: https://www.linkedin.com/company/ppassociates64/
