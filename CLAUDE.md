# Nolan Wayne Dance

Dance instruction and wedding first-dance choreography in Austin, TX. Owner and instructor:
Nolan Wayne. The site is also the portfolio piece for Nolan's dev business, **Wayne Studios**
(https://waynestudios.dev), so it has to be flawless and feel premium.

## Brand facts

- **Nolan Wayne Dance**, nolanwaynedance.com, Instagram **@n.wayne_** (since 2026-09-25).
  Rebranded June 2026 from Dance by Nolan / dancebynolan.com, which 301-forwards here.
- One public persona, "Nolan Wayne," across dance and founder work. Legal name Nolan Whitely
  stays off anything public.
- No public email anywhere. The Web3Forms contact form is the only contact path (receiving
  address is set in Web3Forms via `access_key`).
- Bio facts (Nolan's wording, Home page "Meet Nolan"): 16+ years dancing; Ballroom
  (International and American), Country, West Coast Swing; musical theatre as a kid;
  captain of the UT Austin Ballroom team in college; Masters-qualified on the UCWDC circuit
  (highest achievable level); competes at the Advanced level in WCS (WSDC Advanced);
  DWTS Austin raises close to $3 million each year; Nolan partnered Dana there (jive, placed second). The bio text is Nolan's (2026-12-01); keep it verbatim.
- Results: 1st place Advanced Two-Step Jack & Jill (with Em Andrews, @emyandrews) and
  Strictly (with Kristina "Zaza" Casazza, @littlekzaza), Ask Me To Dance Wild West
  Competition, Cedar Park TX, 2026-06-12. Country Swing Finals at Forever Country (Dallas).
  UCWDC World Championships (Pro-Am).

## Positioning and offer

- **Target the empty pond:** people who don't dance yet but have a reason to start
  (wedding, partner, nights out, bucket list). Who pays: older adults, wedding couples, casual
  social dancers. Not the competitive WCS crowd; their opinion pays nothing. Jargon like
  "UCWDC" is quiet proof, never the hook.
- **Rate:** $120 / hr (changed 2026-11-02 from $90 / 45 min). Wedding packages: 4 lessons $480, 8 lessons $960 (Most Popular), 12 lessons $1,320 (one lesson free).
- **The hook is free:** a free 15-min consult call, booked on Cal.com (since 2026-11-02; Nolan has
  no fixed lesson location right now). Every Book button opens the scheduler
  (`nolanwaynedance/consult`, account `nolanwaynedance`, weekdays noon to 8pm and weekends 1 to 8pm Central, Google
  Calendar connected). The contact form stays as "send a message" for people who'd rather write.
- **Cal.com API:** key in `~/.config/calcom/key.env` (`CAL_API_KEY`, outside the repo; never
  commit or print it). Use it for any Cal.com change: `api.cal.com/v2`, header
  `Authorization: Bearer $CAL_API_KEY`. Schedule "Working hours" (id 2589394) is the default;
  holidays are date overrides marked unavailable (Christmas Eve/Day, New Year's Eve/Day, Easter,
  Memorial Day, July 4, Labor Day, Thanksgiving), set through 2027.
- **Paid lessons book directly** at `nolanwaynedance/lesson` (Cal.com event 8127051, since
  2026-11-30): 60 min, $120 paid at the lesson, 15-min buffer after, 12-hour minimum notice,
  location "Austin, TX. Exact place confirmed after booking."
- **Share nolanwaynedance.com/book, never a cal.com link.** Cal.com's own preview card reads
  "Meet Nolan Wayne" and can't be changed; `/book` has its own "Book a Time" preview.
- **Promo cards** (`promo-*.jpg`, built by `make_promo_cards.py`; regenerate, never hand-edit):
  show "Book a FREE Introductory Lesson"; keep the price and any dated promo off the art.
  Fine for Instagram, Facebook feed and the website, with captions in `social-captions.md`.
- **Facebook Marketplace is different:** no branded card, no URL or @handle, no "Free"/$0.
  Those trip the off-platform-ad filter and the listing gets pulled in 24-48h (2026-06-30).
  Use a real undesigned photo, the real rate in the price field, plain text, contact kept
  on-platform. See `marketplace-listing-wedding.md`.
- **Audience priority** for the site: dance clients, then businesses (potential Wayne Studios
  clients), then developer peers. Taste: many small premium touches, not gimmicks (a
  count-along beat widget was rejected as cheap). Booking conversion comes first.

## Goals

- **Get featured by The Knot, WeddingWire and Brides of Austin** (set 2026-12-01). Removed from
  "As featured in" until each feature is real and linkable. Plan:
  - The Knot / WeddingWire (one company, managed via WeddingPro): free vendor listings on both;
    collect direct reviews from past couples (WeddingWire Couples' Choice 2025 bar: 7+ reviews in
    the year, 4.5+ average; reviews don't transfer between platforms; never several from one
    couple); ask couples' photographers to submit Real Weddings via Two Bright Lights crediting
    "First dance choreography: Nolan Wayne Dance"; link features to the listing via ideas@theknot.com.
  - Brides of Austin (local print, Wedlink Media): couples submit at
    bridesofaustin.com/wedding-submissions and list Nolan as a vendor; pitch the editor a story
    (first dances for couples who've never danced, or a real couple).
  - Status: not started. Update here as listings, reviews and features land.

## Site and hosting

- Static site, plain HTML/CSS/JS, no build step. Pages: `index.html` (Home, which also carries
  lessons), `weddings.html`, `book.html`, `404.html`; shared `styles.css` and `main.js`.
  `lessons.html` is only a redirect stub to `/` for GitHub Pages (2026-12-01).
- Clean URLs: `/`, `/weddings`, `/book` (Vercel `cleanUrls`; old `.html`, `/wedding-services`
  and `/lessons` addresses redirect permanently). Internal links use the clean form; lessons
  links point to `/#lessons`. Nav: Home, Weddings, Book, Contact.
- **Workflow: test before live.** Work on the `testing` branch and push. Vercel (team
  waynestudios, project `nolanwaynedance`) deploys it to **test.nolanwaynedance.com**
  (behind Vercel login, noindex). Merge to `main` only when Nolan approves.
- **Live** is still GitHub Pages from `main` (repo `nolanwayne/nolanwaynedance` (moved from NWhitely), public;
  `_config.yml` keeps notes and scripts off the site). Planned: move the live domain to
  Vercel, then make the repo private. DNS is at GoDaddy; Nolan adds records.
- `.gitignore` ignores raw `*.MP4`; web videos in `assets/*.mp4` are explicitly un-ignored.
- `CHANGELOG.md` records every notable change.

---

# Design system (2026-11-02: new structure, original noir and gold)

- **Concept: the line of dance.** A single gold SVG line (`.lod`, built in `main.js` from every
  `[data-count]` section) runs down the margin on the section's `data-side` and crosses between
  sections, drawing with scroll. New sections need `data-count` and alternating `data-side`.
- Section headers are counts: `.count` numeral plus `h2`; right-side sections use `.sec-head.is-right`.
  **Home has no numerals** (Nolan, 2026-12-01): its headers are `.sec-head.bare`, and its sections keep
  `data-count`/`data-side` only for the line. Home order (2026-12-01, Lessons merged in): hero,
  Reviews, Meet Nolan, Styles I teach (`#lessons`), How it works, Pricing, Featured (DWTS Austin
  plus the As Featured In names), Competition, Planning a wedding? (one link to /weddings),
  Questions, Book a free consult, Send a message, Instagram (the live Behold feed; keep it).
  "How it works" steps are numbered 1-4 (a 5-8 count-in was tried; too obscure for beginners).
- **Home hero is the original banner, kept on purpose** (`.noir-hero`: full-bleed portrait, Fraunces
  headline, Montserrat buttons, settle-in and drift, headline fades on scroll). Don't restyle it.
  Weddings uses the new layout with a video hero; Nolan prefers its flow.
- Kept from the original site: noir default with brass/gold accents (`--accent`), grayscale photos that turn to color on hover,
  fade-in reveals. Light mode is opt-in via the toggle.
- Type: Big Shoulders Display, Familjen Grotesk, Newsreader italic (reviews). Self-hosted in `fonts/`.
- Components: `.sheet` program lists with dotted leaders, `.countin`, `.picks` reviews, `.qa`,
  `.rate`, `.footage` (no device frames), `.album`.
- Don't reintroduce: card grids, icon trios, ✦ dividers, sheen or magnetic buttons,
  word-split headline reveals, cursor spotlights. One exception Nolan asked for (2026-12-01): the
  Reviews sections on Home and Weddings are a 2x2 of four quotes (`.picks`), each with a small row
  of five gold stars over a thin rule (all reviews are real 5-star ratings). Keep it typographic
  (Newsreader italic, no boxes, no backgrounds).
- Nolan is independent: no fixed studio, no "partner studios". Lessons are in-home, at a place
  he names, or virtual.
- The full-red redesign and the original build are both in git history (branch
  `redesign-line-of-dance`, commit `eb5ad16`).

# Site copy

Nolan's voice, banned words and the **customer-facing site copy guidelines** are in the global
CLAUDE.md. Write to those guidelines from the start. For this site:

- Applies to all copy: headlines, FAQs, pricing, forms, buttons, captions.
- Most site copy is now Nolan's own (bio, FAQs, Styles, How it works, package lines). Keep it
  verbatim; fix only clear typos and ask about anything else.
- Headings are plain and familiar: "Reviews", "Pricing", "Frequently asked questions",
  "Book your consultation today". No idioms or wordplay ("On the record", "The rate",
  "From the studio to the spotlight" were rejected 2026-11-02).
- Concrete dance terms over abstractions: "classic country", "a two-step to your song".
- The beginner angle is the core pitch: "A lot of my students start with zero experience."
- Avoid: "a few extra flourishes", "fits your vibe", "'80s power ballads", "mission",
  "passion for", "perfect" as filler.
- Example of the voice (Nolan, 2026-12-01):
  > Pretty much. The tempo and structure of the song usually decide the style, but I'm flexible.
  > I've built routines to everything from Ed Sheeran to classic country. No song yet? I'll help
  > you pick one that works.

## Credibility lines

- "As seen on Dancing with the Stars Austin" is fine **on the website**, where there's room
  to explain it (a Center for Child Protection charity fundraiser that raises close to
  $3M each year, not the TV show). Keep it OFF standalone marketplace cards/graphics: with
  no context a stranger reads it as the TV show and feels misled. On cards, use proof tied
  to the piece instead (e.g. a competition result + event, "16+ years teaching").
- The Knot, WeddingWire and Brides of Austin were removed 2026-12-01: Nolan wants explicit
  features from them first. Only DWTS Austin is claimed as a feature. Add an outlet back only once
  a feature is live and linkable.

## Leave alone

- **Testimonial quotes.** They're meant to sound like different real people
  ("anxiety dreams terrified", "ran through the dip 50 times"). Casual words are fine
  *inside a quote*; the voice rules apply only to Nolan's own copy.

---

# Local preview and screenshots

Claude can't watch a live browser window. It "sees" the site by rendering it in
**headless Chromium (Playwright)** and capturing screenshots, then reading the PNGs.
"Take a screenshot" = "look at the page via the Chromium we set up." There is no live feed.

**1. Serve the static site (background):**
```
python3 -m http.server 8765 --directory /Users/nolan/Documents/NolanWayneDance
```

**2. Playwright + Chromium** live under `/tmp/nwdshot` (browser binary cached in
`~/Library/Caches/ms-playwright`, which survives reboots; `/tmp/nwdshot` may not).
If `/tmp/nwdshot/node_modules/playwright` is missing, reinstall:
```
mkdir -p /tmp/nwdshot && npm i --prefix /tmp/nwdshot playwright && \
  /tmp/nwdshot/node_modules/.bin/playwright install chromium
```

**3. Screenshot script** (run with `node` from `/tmp/nwdshot`):
```js
const { chromium } = require('/tmp/nwdshot/node_modules/playwright');
const b = await chromium.launch();
const ctx = await b.newContext({ viewport:{width:1440,height:820}, colorScheme:'dark', isMobile:false });
const p = await ctx.newPage();
await p.goto('http://localhost:8765/weddings.html', { waitUntil:'load' });
await p.waitForTimeout(900);
await p.screenshot({ path:'shots/out.png', fullPage:true });
await b.close();
```
Locally, use the `.html` file names (the Python server has no clean URLs).
Then **Read** the PNG to view it. Useful flags:
- Light/dark: `colorScheme:'light'|'dark'`. Mobile: `viewport:{width:390,height:844}, deviceScaleFactor:2, isMobile:true`.
- Full-page LAYOUT check: inject `addStyleTag({content:'.reveal,.fade-in,.fade-in-stagger>*{opacity:1!important;transform:none!important}'})` so below-fold reveal content shows.
- To test the REAL scroll-reveal behavior (catch blank/stuck sections), do NOT force visibility; use `page.mouse.wheel(0, N)` then screenshot.
