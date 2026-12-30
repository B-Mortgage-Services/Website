# Website Todo

> **December 2026:** the Bev redesign replaced most of the pages mentioned below.
> Current items are in `FOLLOW-UPS.md`. This list is kept for its history.

## Trust Bar — Employer Logo Permissions

Need to seek authority from each employer before displaying their logos on the site.

### Logos requiring permission
- [ ] Altair
- [ ] FatFace
- [ ] Nottingham Trent University
- [ ] Sopra Steria
- [ ] Target

### Pages affected (commented out until permissions granted)
- [x] Homepage (`themes/bms-theme/layouts/index.html`) — commented out
- [x] Employers page (`themes/bms-theme/layouts/employers/list.html`) — commented out

### Section backgrounds changed to white (restore when trust bars go live)
- [ ] Homepage "Our Services" — restore `section--cream` (currently `section--white`) in `index.html`
- [ ] Individuals "What Are You Looking to Achieve?" — restore `section--off-white` (currently `section--white`) in `individuals/list.html`

### To reactivate
Once permissions are confirmed, uncomment the relevant `<!-- Partner Logos Section -->` or `<!-- Lender Trust Bar -->` block in each affected layout file. Remove any logos where permission was not granted. Also restore the section background classes listed above.

---

## Trust Bar — Lender Logo Permissions

Need to seek authority from each lender before displaying their logos on the site.

### Logos requiring permission
- [ ] Halifax
- [ ] Santander
- [ ] Barclays
- [ ] HSBC
- [ ] Coventry Building Society
- [ ] NatWest
- [ ] Nationwide

### Pages affected (commented out until permissions granted)
- [x] Individuals/Mortgages page (`themes/bms-theme/layouts/individuals/list.html`) — commented out

---

## Mortgage pages redesign — follow-up (raised 6 October 2026)

Feedback on the combined homepage preview at `/home-new/`. Items marked
**placeholder built** are visible in the design now and need real content.

### Infographic videos

Several explanatory sections would work better as short infographic videos
than as text. A placeholder block (title + 16:9 frame + play affordance) is in
place so the layout can be judged before any video exists.

Built as a responsive carousel ("The short version"), four cards with a brief
description under each. Shows 4 / 3 / 2 / 1-plus-peek as the viewport narrows;
arrows appear only when the track actually scrolls.

- [x] **Bank or broker? What actually changes.**
- [x] **From first call to front door.**
- [x] **Self-employed? What lenders actually look at.**
- [x] **Credit history isn't simply pass or fail.** — new topic, placeholder
      only. Adverse credit, defaults, CCJs, missed payments. Needs copy as well
      as a video.

**Content removed from the homepage to make room.** The broker-vs-bank
comparison table is gone — its content is meant to live in the first video,
so until that video exists the homepage does not explain the difference in
text. The table is in git history if it needs to come back or move to a
sub-page.

The five-step process was briefly removed too, then **reinstated** — a
placeholder conveys nothing and the page was visibly missing that
reassurance. It keeps Bev's quote, which belongs with it. The matching video
was dropped from the carousel so the two don't duplicate.

The self-employed / complex income section was **removed entirely**,
including its dropdown menu item: it did not earn the space it took given the
carousel video covers the same ground. The `?topic=complex-income` mapping on
the contact page is left in place and still works if a link ever uses it.
- [ ] Decide production route, aspect ratio and whether videos are hosted
      (YouTube/Vimeo embed) or self-hosted. Embeds will need a cookie-consent
      path, since the current banner gates third-party scripts.
- [ ] Replace `.video-block__frame` placeholder styling with a real poster
      image per video, and add captions/transcripts for accessibility.

### Pages to split out of the homepage

`/mortgages/first-time-buyers/` and `/mortgages/remortgage/` already exist and
are the pattern to follow — hero, what we help with, process, FAQs, CTA.

- [x] **Moving home** → `/mortgages/moving-home/`. Built. Porting vs a new
      mortgage, five-step process, six FAQs. Removed from the homepage and
      added to the Mortgages dropdown.
- [x] **Buy-to-let** → `/mortgages/buy-to-let/`. Built. How BTL lending
      differs, who we help, the £295 fee, a tax note pointing at an
      accountant, six FAQs. Carries the unregulated note in the hero and
      again in the FAQs. Removed from the homepage.
- [ ] **Self-employed & complex income** → `/mortgages/self-employed/` is the
      last one still living as a `#complex-income` section on the homepage.
- [ ] Both new pages claim things that should be checked before go-live:
      that porting is never guaranteed, and the general shape of BTL criteria
      (larger deposits, rent-based stress testing, interest-only being common).
      All are hedged with "usually" or "typically" and none names a figure,
      but they are still statements about lending and need Openwork sign-off.

### Sections needing design work

- [x] **Protection teaser** — rebuilt as proper cards: accent bar, icon in a
      tinted circle, the scenario as a label, the question as the main text,
      and the product name below a hairline rule. Built as the
      `protection-scenarios.html` partial, because the brief's Phase 2.3
      rebuilds the protection page around these same three scenarios — reuse
      it there rather than rewriting the markup.
- [ ] When the protection page is rebuilt (Phase 2.3), consider linking each
      scenario card to the matching section on that page. They are static at
      the moment because there is nothing specific to link to yet.
- [x] **For employers** — resolved differently. A banner was built, then the
      whole bottom-of-page section was removed because it didn't sit well with
      the rest of the homepage. Employers are now the fourth journey card
      ("Solutions in the workplace"), which surfaces them higher up and treats
      them as an audience rather than an afterthought. The `.employer-banner`
      CSS is still in main.css if a banner is wanted on /employers/ itself.
- [ ] Decide whether "Solutions in the workplace" is the right card title. The
      other three cards are first-person visitor intents ("Buy my first home",
      "Move home"), so this one breaks the pattern. A first-person
      alternative would read "Support my team".

### Performance and markup — resolved

- [x] **The wellness questionnaire no longer sits in every page's DOM.** It
      was ~23KB of markup after the footer on all 18 pages, including 18
      inputs, 12 selects and 10 headings, on pages that could never open it.
      It now lives in a `<template>` and is cloned into the page by
      `ensureWellnessModal()` on first open, and the template itself only
      ships on pages with `wellnessModal: true` in their front matter —
      currently /wellness/, /affordability-calculator/ and
      /overpayment-calculator/.
- Worth knowing for the record: the old `visibility: hidden` did already keep
  it out of the accessibility tree and the tab order, so screen readers were
  not reading it out, and there was no `<form>` element so nothing could be
  submitted. The real costs were page weight, document structure, and
  crawlable content on pages it had no business being on. Those are fixed.
- [ ] **If you add a wellness trigger to a new page, set `wellnessModal: true`
      in its front matter.** Forgetting now degrades to a redirect to
      /wellness/ rather than a dead button, but it is still worth getting
      right.

### Third-party embeds and consent

- [x] **The Jotform reviews widget is now gated behind cookie consent.** It
      previously contacted www.jotform.com, events.jotform.com and
      files.jotform.com on page load, before the visitor had answered the
      banner. No cookies were set, but the request alone discloses the
      visitor's IP, and "events." implies analytics. Inconsistent for a
      regulated firm running a consent banner.
- The mechanism is reusable. Any third-party embed can be gated the same way:
  `<script type="text/plain" data-bms-consent-src="…">` plus a
  `[data-bms-consent-placeholder]` block, optionally containing a
  `[data-bms-consent-accept]` button. See the comment at the top of
  `bms-cookie-consent.js`. **Use this for the explainer videos** if they end
  up as YouTube or Vimeo embeds.
- [ ] Ask Jotform what `events.jotform.com` collects, and reflect the widget
      in the cookie policy page — it currently doesn't mention Jotform.
- [x] **Static reviews now act as the consent fallback.** No consent shows our
      own curated reviews from `data/reviews.json`; consent swaps them for the
      live Jotform feed. Search engines don't accept cookies, so they always
      get the static version — which closes the gap where the widget's content
      only existed after JavaScript ran.
- [x] **Four real Google reviews added to `data/reviews.json`**, all naming
      Bev, quoted verbatim, taken from the live widget on 7 October 2026.
      Tagged so the first-time-buyer and remortgage pages each lead with a
      matching review.
- [ ] **Confirm permission to quote these four by name** (brief question Q6).
      Google reviews are public, but naming individuals on a regulated firm's
      marketing page is something Openwork will likely ask about.
- [ ] Reviews deliberately left out, and why, in case anyone wonders:
      Richard Grainger ("the best possible mortgage deal on the market") and
      Nicky Reed ("the perfect mortgage deal") both make superlative claims
      the brief's copy rules rule out; Salisu Wada credits "Brunsdon
      Financial", the old entity the brief says to remove everywhere. Another
      18 reviews mention Bev if a different selection is wanted.
- Note this is **not** about star ratings in search results. Google has not
  supported self-serving review rich results since 2019, so no amount of
  on-page markup will produce stars. Those come from the Google Business
  Profile, where the reviews already live.

### Compliance

- [x] **Openwork approval line is always shown in the footer**, on all 18
      pages, falling back to "xx/xx/xxxx" until a real date exists. This
      deliberately reverses the redesign brief, which said to hide the
      sentence rather than publish a placeholder (its §2.2), and means the
      brief's acceptance check "no xx/xx/xxxx anywhere in the built site" will
      now fail by design. Noted so nobody 'fixes' it back.
- [ ] **Set `financialPromotionApprovalDate` in `hugo.toml`** the moment the
      pages are approved, e.g. "6 October 2026". It fills in site-wide from
      that one value. Verified both states render correctly.
- [ ] Until then, be aware the live site carries a visible placeholder date.
      Worth a decision before go-live about whether that is acceptable to show
      the public, or whether the pages should simply not be published until
      approved.

### Content

- [x] **Fees section** — built on the homepage. No fee for residential
      mortgage advice; £295 for buy-to-let.
- [ ] Confirm **when the £295 buy-to-let fee is payable** (on application, on
      offer, or on completion) and whether it is refundable. The section says
      only what was confirmed; the timing line is marked INPUT NEEDED.
- [ ] Check the fee statement against **Openwork's required wording** before
      go-live. This supersedes open question Q4 in the redesign brief, and the
      old "we may charge a fee, agreed upfront" FAQ answer has been replaced.
- [ ] **FAQs moved off the homepage.** Each sub-page now owns its own
      questions. Review them for relevance and add page-specific ones —
      moving-home and buy-to-let will need their own once those pages exist.

### Reviews — resolved

- [x] **Jotform Google reviews widget restored** on the homepage. Confirmed it
      is populated live from Google in the real build, so the empty-section
      problem the redesign brief raised does not apply. No further action.
- The `reviews.html` partial and empty `data/reviews.json` remain in the repo
  as the fallback if the widget is ever dropped. Brief question Q6 (supplying
  static reviews) is therefore moot unless that happens.

### Automated email delivery (next piece of work)

The first-time buyer wizard's **"Email my results to me"** button saves the
figures to `contact_enquiries` and tells the visitor *an adviser will email
your results shortly*. That is deliberate and currently true — **nothing in
this project sends email**. Decided 2026-10-08 to ship adviser-sends first and
build real delivery next.

- [ ] Build `functions/api/send-results.js` so the button does what it says.
      Groundwork already in place:
      - `SENDGRID_API_KEY` is already set as a **Production** secret in
        Cloudflare, but **no code reads it**. It will also need adding to
        **Preview**, which is a separate set of variables — that exact gap
        caused the wellness tool outage.
      - The figures are already assembled as text in `resultsAsText()` in
        `ftb-wizard.html`; an HTML email template can reuse it.
      - Needs a verified sender domain in SendGrid before anything will
        deliver, plus deliverability testing (SPF/DKIM on the domain).
- [ ] When it ships, update the success copy in `ftb-wizard.html`
      (`#ftbCaptureSuccessMsg`, and the comment above it) from "an adviser
      will email" to something like "check your inbox", and the same line in
      `CLAUDE.md`. **Do not change that copy before the sending works** — it
      is the only thing stopping the site promising an email it cannot send.

### Bugs found incidentally

- [ ] **Twelve pages still have doubled titles.** `seoTitle` was added to the
      new mortgage pages but not the rest, so these still render as
      `<page> | B Mortgage Services | Expert Mortgage & Protection Advice` —
      around 80 characters, where Google truncates near 60, so the useful half
      is cut off. Affected: budget-planner, affordability-calculator,
      overpayment-calculator, contact, wellness, wellness/report, individuals,
      individuals/protection, employers, cookie-policy, tags, categories.
      Fix by adding `seoTitle` to each page's front matter. Worth deciding the
      wording per page rather than applying one pattern.

- [ ] **`--text-light` is used but never defined.** Eight rules in `main.css`
      set `color: var(--text-light)` (lines 4806, 6398, 6419, 6462, 6501,
      6528, 6619, 6760) but the variable is absent from `:root`, which only
      defines `--text-primary` and `--text-secondary`. With no fallback value
      those rules do nothing and the text inherits whatever colour its parent
      has — mostly on the budget planner. Either add the variable or change
      those eight rules to `--dark-grey` (#666). Needs a look at the affected
      pages to decide which, since adding it will change how they render.

- [ ] **Missing favicon.** `baseof.html:32` points at `images/favicon.png`,
      but that file exists nowhere in the repo — not in `static/images/` nor
      `themes/bms-theme/static/images/`. Every page therefore 404s on its
      favicon and browsers show a blank icon. The markup is already correct;
      it just needs the asset adding.

---
