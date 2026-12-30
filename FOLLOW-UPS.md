# Things to come back to

For Phil and Bev. Written 30 December 2026, after all five phases of the
redesign were built on the `bev-redesign` branch. The live site hasn't been
touched.

## Must be done before launch

### Approvals

- [ ] Openwork approves the finished site. Put the date in `hugo.toml`
      (`financialPromotionApprovalDate`). The footer shows `xx/xx/xxxx` until then.
- [ ] Openwork agrees the fee and commission wording. It is on the homepage, the
      four mortgage pages, `/employers/` and `/welcome/`.
- [ ] The people quoted in reviews agree to be quoted: Jonah Philpott, Taylor
      Gilmour, Clare Ford and Eamonn Colbert.
- [ ] Bev reads every page aloud and changes anything they wouldn't say.
- [ ] Two or three clients look at the homepage and say whether it sounds like Bev.

### Settings that make the forms work

Until these are set, the contact form, "Send my figures to Bev" and the
first-time buyer tool show an error instead of sending. Set them in Cloudflare,
in **both** Preview and Production.

- [ ] `SENDGRID_API_KEY`
- [ ] `ENQUIRY_TO_EMAIL`: where enquiries should arrive
- [ ] `ENQUIRY_FROM_EMAIL`: a sender address verified in SendGrid
- [ ] `TURNSTILE_SECRET_KEY`: the captcha's secret key
- [ ] The captcha's real site key, in `hugo.toml` (`turnstileSiteKey`). The one
      there now is Cloudflare's test key and lets everybody through.
- [ ] Send one real enquiry from the preview and check it arrives.

### Privacy

- [ ] Link the correct privacy policy everywhere. At the moment the footer goes to
      Openwork's notice, while the forms and cookie banner go to
      `privacy-policy.pdf`, which our own notes call a placeholder.
- [ ] The policy should mention the services that handle people's details:
      SendGrid (email), Cloudflare (hosting and captcha), Calendly (bookings) and
      Supabase (wellness check and page visits).
- [ ] Confirm the promise to employees is true. See "What happens to employer
      details" below.

### Facts to confirm

- [ ] The calculator figures are current. See the list below.
- [ ] "Several large employers already point their people to me."
- [ ] "Three in five employees say money worries affect their ability to do their
      job." The Money and Pensions Service page blocked our check, so someone
      needs to open it and read it.
- [ ] "I can often arrange an Agreement in Principle within 24 hours" and "I'll be
      in touch within 24 hours" are promises Bev is happy to keep.
- [ ] The Calendly page used for employers (`workplace-advice-enquiry`) is the
      right one.

### Technical

- [ ] Test on a real iPhone and a real Android phone, and in Safari and Edge. So
      far it has only been tested in desktop Chrome, including at phone sizes.
- [ ] Old pages were stuck in Cloudflare's cache on the main domain in October
      2026, and clearing the cache didn't work. Check this before launch. See
      "cache purge" in `CLAUDE.md`.

## What happens to employer details

| Where | What is asked | Where it goes |
| --- | --- | --- |
| Contact form | "Did your employer mention me? Which one?" (optional) | In the email to Bev. The website keeps no copy. |
| "Send my figures to Bev" | Doesn't ask | |
| Wellness check | Sick pay and death in service, but not the employer's name | Saved in Supabase with the other answers, and the email address if given |
| Page visits | Doesn't ask. A link made for one employer can carry a campaign name | Saved in Supabase |

- [ ] The CRM has a report on visits by employer, based on those campaign names.
      Confirm no employer is ever shown it. If they are, the promise on
      `/employers/` and `/welcome/` needs changing.

## Calculator figures for Bev to confirm

| Figure | Used now |
| --- | --- |
| Interest rates, affordability calculator | 3.75% to 4.75% |
| Interest rate, moving costs | 4% to start with; people can change it |
| Legal fees | £2,500 buying, £1,500 selling |
| Survey | £500 |
| Estate agent | 1% plus VAT |
| Stamp Duty, standard | Bands at £125,000, £250,000, £925,000 and £1.5 million |
| Stamp Duty, first-time buyers | Nothing up to £300,000, then 5% up to £500,000 |

They live in `data/affordability.json` and `data/annual_rates.json`.

## Decisions to make

- [ ] **Questions lost with `/individuals/`.** These aren't answered as fully
      anywhere else. Should any come back?
  - Borrowing up to six times income (the calculator mentions it briefly)
  - Whether a home's energy rating affects the mortgage rate
  - Combining card debts into the mortgage (partly covered on the remortgage page)
  - Track record mortgages and 98% lending
- [ ] **The £295 fee.** Say when it is payable and whether it is refundable?
- [ ] **Wellness check: marketing consent.** Giving an email address also signs
      people up to occasional emails. The contact form now asks separately, and
      this should probably match.
- [ ] **Wellness check: regulatory wording.** The report and its PDF say B Mortgage
      Services is "authorised and regulated by the Financial Conduct Authority".
      The footer says it is an appointed representative. Ask Openwork which is
      right for the report.
- [ ] **Wellness check: "UK average 19 days".** Removed from the protection page,
      but still a bar on the wellness report's savings chart. Keep it?
- [ ] **Wellness check: scoring.** The page says the four areas are worth 35, 30, 20
      and 15. The technical notes say 35, 30, 10 and 15.
- [ ] **Cookies.** Page visits are recorded for the length of a visit even when
      somebody declines cookies. The cookie policy says so, but check that is
      acceptable.
- [ ] **Wellness check and page visits still use Supabase.** Only enquiries moved to
      email.

## Tidying up

- [ ] Old pictures no longer used on any page: `BevOffice.png`,
      `clientmeeting.jpg`, `clientmeeting3.png`, `wellness-app.png`,
      `wellness-app2.png`, `Employee-engagement.png`, `wellness-dial.png`. Delete
      them if nobody needs them.
- [ ] The main stylesheet still holds styles for pages that have gone.

## Ideas for later

- A welcome page for each named employer. `/welcome/` is built so these can be
  added: see the note in `content/welcome/_index.md`.
- Client stories.
- A new letter for employers, to replace the brochure.
- An email from Bev twice a year.
- A thank-you for people who recommend Bev. The wording about gifts was left out.
