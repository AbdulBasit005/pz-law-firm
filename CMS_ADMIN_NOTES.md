# PZ Law Firm — CMS & Pre-Launch Admin Notes

This project uses structured, CMS-friendly TypeScript content modules inside `src/content/` (mirroring WordPress custom post types and page fields) so all copy, placeholders, dates, and translations can be edited cleanly without touching UI layout code.

## 1. Content File Map

- `src/content/firm.ts`: Firm name, principal advocate, Islamabad address, telephone/WhatsApp (`0333-2722414`), email (`pz.lawfirmislamabad@gmail.com`), working hours (Mon–Fri 9:00 AM–6:00 PM; Sat 10:00 AM–6:00 PM), `[one working day]`, navigation items, and Analytics/Search Console IDs.
- `src/content/home.ts`: Home page copy in English (`en`) and Urdu (`ur`).
- `src/content/about.ts`: About page copy, `[practises before ...]` placeholder, and `[Optional] Team` placeholder.
- `src/content/practiceAreas.ts`: All 7 practice area pages in English and Urdu (`urdu`).
- `src/content/posts.ts`: Blog categories, 5 initial blog post templates, and the 6-month editorial calendar.
- `src/content/resources.ts`: Downloadable informational checklist placeholders and email sign-up copy.
- `src/content/faq.ts`: FAQ items (also rendered as `FAQPage` JSON-LD schema).
- `src/content/legal.ts`: Disclaimer, Privacy Policy, and Terms of Use.

## 2. Before You Publish Checklist

1. **Pakistan Bar Council Rules**: Confirm that all copy remains strictly informational—no "best lawyer" claims, no testimonials, no fee offers, and no client names.
2. **Bracketed Placeholders `[...]`**: Fill in or confirm:
   - `[firm email]` (prefer a firm domain email such as `info@pzlawfirm.pk`)
   - `[hours]` (e.g., Monday to Friday, 9:00 am – 5:30 pm)
   - `[one working day]` response time promise
   - `[practises before ... courts and forums – add courts, years of practice, qualifications]` on the About page
   - `[Optional] Team` section (populate or hide)
   - `[Published date]` and `[date]` ("Last reviewed") on each Insights post
3. **Statutory Numbers Marked with Asterisk (`*`)**: Verify every statutory time limit and threshold marked with `*` against the current Finance Act, SECP notifications, and Trade Marks Rules on the day you publish, and review every six months.
4. **Analytics & Search Console**: Set environment variables in `.env.local` (or hosting provider):
   - `NEXT_PUBLIC_SITE_URL=https://pzlawfirm.pk`
   - `NEXT_PUBLIC_GA_MEASUREMENT_ID=G-XXXXXXXXXX`
   - `NEXT_PUBLIC_GSC_VERIFICATION=...`
5. **Post-Launch**:
   - Register Zaki Center, I-8 Markaz, Islamabad on Google Business Profile with verified category and hours.
   - Submit `/sitemap.xml` in Google Search Console.
   - Connect `/contact` and `/resources` forms: both are wired to Web3Forms (`https://api.web3forms.com/submit`) via `web3formsAccessKey` in `src/content/firm.ts` (overridable with `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY`).

## 3. Six-Month Editorial Calendar (2 Posts per Month)

Add a short **Legal Updates** post after each Finance Act, SECP notification, or important judgment that affects clients.

| Month | Post A | Post B |
| --- | --- | --- |
| Month 1 | You received an FBR notice: what to do first *(in `src/content/posts.ts`)* | Sole proprietorship, partnership or private limited company *(in `src/content/posts.ts`)* |
| Month 2 | Annual compliance calendar for a private company *(in `src/content/posts.ts`)* | Do you need an NTN, and who must file a return? |
| Month 3 | How to respond to a trademark objection *(in `src/content/posts.ts`)* | How to register a trademark in Pakistan, step by step |
| Month 4 | Setting up a trust in Islamabad under the 2020 Act *(in `src/content/posts.ts`)* | Trustee duties and annual audit requirements |
| Month 5 | How to appeal a tax order: from Commissioner (Appeals) to the High Court | Sales tax registration and common compliance mistakes |
| Month 6 | Directors' duties and liabilities under the Companies Act, 2017 | Shareholder agreements: clauses startups often forget |

### Rules for Every Post
- Display the published date and **"Last reviewed"** date at the top, and state which law the post covers.
- Target **700 to 1,200 words**, use short headings, and answer the core question in the first paragraph.
- End with one internal link to the matching practice-area page, one related post link, and one call to action.
- Never include client names or identifying facts (anonymised examples only).
- Include the standard disclaimer at the foot of each post.
