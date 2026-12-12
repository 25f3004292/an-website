# Brief for Google AI Studio (Gemini): Ekohra website

Read this whole file before doing anything.

## Your job
Deploy this website **exactly as it is in the GitHub repo**:
https://github.com/25f3004292/an-website (branch `main`)

- **Do not redesign, rewrite, refactor, "improve" or regenerate** any code, text, colours, layout or animations.
- **Do not add, remove or rename** pages, sections, components, features or files.
- **Do not change any values** in `src/config/contact.ts` (see "Where the data lives").
- **Do not add** a phone number, WhatsApp button or WhatsApp number anywhere.
- If something fails to build, report the exact error. **Do not work around it by changing code.**
- The live address must stay **https://ekohra.ai.studio**.

## How to build
| Setting | Value |
|---|---|
| Framework | Vite + React + TypeScript |
| Install | `npm install` |
| Build | `npm run build` (runs `tsc -b`, `vite build`, then `node scripts/postbuild.mjs`) |
| Output folder | `dist` |
| Hosting type | Static site |

`scripts/postbuild.mjs` creates `dist/work/`, `dist/contact/` and `dist/services/` so those pages load directly. Keep that step.

## Pages
- `/` Home
- `/work/` Our Work (design catalogue with filters)
- `/services/` Our Services (Website Development + pricing + testimonials)
- `/contact/` Contact (enquiry form)
- **Terms, Refund & Privacy Policy:** a pop-up, not a separate page. It opens from any link to `#policy` (under the contact form's Send button, and in the footer). Example: `https://ekohra.ai.studio/contact/#policy`

## Where the data lives (single source of truth)
| What | File |
|---|---|
| Instagram, form key, email | `src/config/contact.ts` |
| Pricing plans and prices | `src/components/ui/services-pricing.tsx` |
| Services card | `src/components/ui/services-card.tsx` |
| Terms, Refund & Privacy Policy text | `src/components/ui/policy-dialog.tsx` |
| Contact form | `src/components/ui/contact-with-globe.tsx` |
| Header, footer, home page | `src/main.tsx` |
| Profile pictures (not used by the site) | `brand/` |

Current values in `src/config/contact.ts`. **These are correct; leave them as they are:**
- `instagram: 'ekohra.studio'`
- `web3formsKey: '1acb255e-b8ae-4209-a586-b0f8c4c771ad'`. This sends contact-form enquiries to the business Gmail (`inkura.studio@gmail.com`). It is a public form key and is meant to be in the code.
- `email: ''`. **Intentionally empty.** The Gmail must **not** be shown on the website.

## What changed recently (so you don't undo it)
1. **Services:** Only **Website Development** is offered. The "Website Management" service, its card, its pricing tab and every mention of it were removed on purpose. Don't bring them back.
2. **Pricing:**
   - **Launch:** from ₹6,999, "Best for personal portfolios"
   - **Grow:** from ₹13,999, "Best for businesses", highlighted
   - **Custom:** no price and no label ("Let's scope it" / "Tailored quote")
   - On phones the plans show as a one-column list.
3. **Contact form:**
   - Sends real enquiries through Web3Forms (`https://api.web3forms.com/submit`).
   - Fields: name, business (optional), email (required), service choice, message.
   - **No phone field.**
   - A "Message on Instagram" button opens a DM to @ekohra.studio. It copies the message first, because Instagram can't pre-fill DMs.
   - Under the Send button: "By sending, you agree to our Terms, Refund & Privacy Policy" (opens the policy pop-up).
4. **Instagram @ekohra.studio** appears on the contact page, in the form, and in the footer ("Message on Instagram" button next to "Let's make it yours", plus an Instagram link).
5. **No WhatsApp and no phone number** anywhere on the site. This is on purpose.
6. **Terms, Refund & Privacy Policy** pop-up, with these rules:
   - 40% advance to start; the remaining 60% is due before final delivery.
   - Refunds are only on the 40% advance: within 24 hours 100%, 24–48 hours 80%, 2–7 days 50%, after 7 days none.
   - Up to 5 changes before final delivery. After delivery, ₹150 per change.
   - No full redesign after a design is approved.
   - Hosting, domain and email are not included.
   - Privacy section covering the contact form.
7. **Thank-you card after sending:** the form is replaced by an animated card that says "Thank you, sincerely." (the handwritten word changes when tapped). It has draggable website-themed stickers and two buttons: "Submit another response" and "Message on Instagram". File: `src/components/ui/thank-you-card.tsx`.
8. **Mobile polish:**
   - scrollbars hidden on phones (except the Our Work filter drawer)
   - smooth "+" menu animation
   - centred Our Work preview pop-up
   - narrower filter drawer
   - tighter contact form
   - testimonials keep scrolling and never pause on tap or hover

## After deploying, check these on a phone
- [ ] `/services/`: one service card; Launch ₹6,999, Grow ₹13,999, Custom with no price
- [ ] `/contact/`: no phone field; Send button; "Message on Instagram" button; the policy link opens the pop-up
- [ ] Footer: "Message on Instagram" button and "Terms, Refund & Privacy Policy" link
- [ ] The words "Website Management", "WhatsApp" and a phone number appear **nowhere**
