# Portfolio content refresh: brief for the update agent

Researched 2026-12-13. The live site (ktptran.xyz) was last updated around Oct 2024. Kevin's role, results and public profile have moved a long way since then.

## Your job and its limits

Update the site's content (and only the small code changes that content needs) so it reflects who Kevin is in Dec 2026. Stop before anything reaches the public.

- **Work on a new branch** (for example `content-refresh-2026`). Never commit to or push `master`. Amplify deploys automatically on every push to `master`, so a push there publishes the site.
- **Never run** `scripts/deploy.sh`, `scripts/teardown.sh`, `cdk deploy` or any `aws` command that changes anything.
- Verify locally: `cd frontend && npm ci && npm run build`, then `npm run dev` and check every section on desktop and mobile widths.
- Finish by pushing the branch and opening a PR (or leaving the branch for Kevin if he says not to push). The PR body must hold the **Needs Kevin** checklist below, with each item ticked or still open. Kevin approves and merges. Merging is the deploy.
- Every claim on the site must trace to a source in this brief. Don't invent metrics, customers or titles. If something here is marked **confirm**, put a placeholder or leave the current text, and list the item in the PR.

## Workflow: preview first, then the real site

1. **Preview (done, under refinement).** The rough draft lives on Claude pages: https://claude.ai/artifact/HRmBkfKDFrr3iN76n3y7Fc. Kevin reviews it and leaves comments there, and the draft is revised until he approves it. **Don't change the site code until he does.**
   **Kevin's revision notes (2026-12-13, round 2). These change the earlier draft copy:**
   - **Copy:** keep it short and general, and keep the About short. **The preview's copy replaces the "Draft copy" section further down.** The AEO rules (answer-first, server-rendered text, JSON-LD) still apply.
   - **Logo:** keep `logo.png` top-left in the nav, as on the current site.
   - **Scrolling:** nav links scroll smoothly to their section instead of jumping. Use `html { scroll-behavior: smooth }`, plus a `scroll-margin-top` the height of the sticky nav, and respect `prefers-reduced-motion`.
   - **Resume:** keep the existing Google Drive link.
   - **ARR:** one combined figure, **$14M+ ARR impacted across AWS and SingleStore**. That's $10M+ at SingleStore (LinkedIn) plus the $4.1M+ the old site showed for his pre-SingleStore work.
   - **Hero:** the role line reads "Manager, Solutions Engineering · SingleStore". Remove the career-path line, and the career timeline isn't needed.
   - **Work section:** one switcher with three tabs, Writing (default), Speaking and Projects.
     - Build it as a small client component, with `<button aria-pressed>` for the tabs.
     - **Render all three panels in the server HTML and only toggle which one is visible** (the `hidden` attribute or a CSS class). Never mount a panel conditionally, or crawlers will miss the articles, talks and projects.
   **Round 3 (2026-12-13):**
   - **Palette:** the original palette is back. The display text uses a purple-to-pink gradient (`#C084FC` → `#DB2777`) on a "Hello, I'm" line above "Kevin Tran", and the `h1` contains both. Borders are `#33353F` and cards are `#181818`.
   - **Button gradient:** keep the same hues, darkened so white text passes 4.5:1: `#2563EB → #9333EA → #DB2777`. The old `#3B82F6 → #A855F7 → #EC4899` stops fail contrast (3.5–4.0:1).
   - **Certifications** sit in a card at the end of About: "6 AWS credentials" (Round 4) on the left, and six 64px badges on the right, each linking to its Credly page. Order them by level: Professional, the Specialties, the Associates, then TechU. Badges get a 150ms lift on hover and a visible focus ring. On mobile they wrap under the text.
   - **Work cards are image cards** at about a 1.9:1 image ratio, in an `auto-fill, minmax(300px,1fr)` grid. Kevin asked for images, which overrides the research's suggestion to keep plain rows. Image sources:
     - *Articles:* SingleStore's own `card_image` URLs from the JSON (linked, never copied).
     - *Talks:* the images on the LinkedIn posts, linked from LinkedIn's servers and never copied:
       - Chicago: **do not use the LinkedIn boardroom photo.** It shows an attendee, and Kevin has no rights to use that person's image (Kevin, 2026-12-13). Use CxO Institute's Chicago skyline image instead: `https://2r59nztcpugajogp.public.blob.vercel-storage.com/migrated/Chicago1-9eywegIDUXrTDapkC3RneSINaSR2dN.png`. Credit it to © CxO Institute.
       - Palo Alto (speaker card): `https://media.licdn.com/dms/image/v2/D4D22AQEZI96dxnd8cw/feedshare-shrink_1280/B4DaDpQM67JEAQ-/0/1790619734198?e=2147483647&v=beta&t=uOX3iluzI8YCvWld1aVWKfFtE9bn2HtzeRH2JUBZ9rw`
       - If a URL breaks, fall back to a text-only card. Add `media.licdn.com`, `www.commonsense.events` and `2r59nztcpugajogp.public.blob.vercel-storage.com` to `remotePatterns` if `next/image` needs it.
     - *Projects:* the existing `public/images/projects/*` files, plus the MySQL RDS project, which uses its article's SingleStore card image. Superseded: four projects now (Round 6 removed Community web platform). The original five were: MySQL RDS → SingleStore, Kafka on EC2 with Terraform, AI inventory detection, Community web platform, and Appointment scheduling study.
   - **Design system** (from 20 design sources: NN/g, Smashing, web.dev, W3C, Material, Refactoring UI):
     - Spacing scale 8/16/24/32/48/64/96: sections 80px apart (56px on mobile; Round 5 and later), cards padded 24px.
     - Fluid type: h1 `clamp(2.5rem,1.6rem+3.6vw,3.75rem)`; h2 `clamp(1.75rem,1.4rem+1.2vw,2.25rem)`; body 17px/1.65 with paragraphs capped at 65ch.
     - Stats in `tabular-nums` at 40px/700.
     - Work tabs use real `tablist`/`tab`/`tabpanel` roles with `aria-selected` and arrow-key support. Unselected tabs get a `#6B7280` border, which passes 3:1.
     - **Section sub-descriptions (Kevin, 2026-12-13):** Work and FAQ each get a one-line sub-description in the same style (17px, `#ADB7BE`). Keep them roughly the same length, one line on desktop. FAQ puts it directly under the heading. Work puts it **below the tab buttons**: the buttons sit right under the heading and never move, and only the line beneath them changes with the selected tab. There are no other intro or credit lines inside the tabs.
       - About: no subtitle (Kevin, 2026-12-13). The heading explains itself, and the paragraph follows straight away.
       - Work · Writing: "Articles on real-time data and AI for technology leaders."
       - Work · Events: "Public, customer-facing interactions with C-level executives."
       - Work · Projects: "Hands-on builds ranging from data pipelines to computer vision."
       - FAQ: "Quick answers about my background, results and focus."
     - **No visible image credit line (Kevin, 2026-12-13):** this supersedes the earlier "credit © SingleStore" rule. Each Writing card links back to its original SingleStore article and loads SingleStore's own image from singlestore.com, which credits the source. Still never copy the images into the repo.
     - **Keep SingleStore mentions minimal (Kevin, 2026-12-13):** in visible copy, name SingleStore only in the hero headline ("Manager, Solutions Engineering · SingleStore").
       - Stat label: "ARR impacted"
       - About: "I lead solutions engineering for new business, helping…"
       - FAQ: "A solutions engineering leader and former AWS Solutions Architect…" and "in published articles and at executive roundtables…"
       - Project titles: "MySQL RDS data integration"; "Kafka ingest into real-time database pipelines."
       - Allowed exceptions: real article titles, link URLs, and JSON-LD `worksFor` (machine-readable, which helps AEO).
       - Where the Draft copy section below conflicts with these rules, the rules win.
     - **Round 4 (2026-12-13): review refinements Kevin approved.** Three reviews informed this round: a portfolio expert, design research on 50 sources, and a YC recruiter. Their reports were scratch files and are not in the repo. The preview is the source of truth; port exactly what it shows.
       - Hero h1 is `Hello, I'm</span> Kevin Tran`. Keep the space after the span so extracted text doesn't read "I'mKevin".
       - Hero tagline: superseded. See the "Leadership facts" entry below for the final wording.
       - Stats: **$14M+** "ARR influenced" · **228%** "ACV attainment · President's Club H1 FY26" · **25+** "Enterprise engagements & POCs". The "13 articles" stat is gone; the Writing tab shows them.
       - About paragraph (Kevin's draft, polished by the recruiter review): "I help enterprises put real-time analytics and AI into production, from executive discovery through proof of concept to adoption. I build with AI every day, from prototype ideation to agentic development." Kevin removed "A former AWS Solutions Architect" from it (2026-12-13).
       - Proof cards replace the principle copy, with no customers named:
         - "Proof over slides": "POCs that cut one platform's costs by $2M+ a year."
         - "Business value first": "Helped a SalesTech platform lift user revenue ~15%." Kevin found "per rep" confusing and asked for the industry to be stated (2026-12-13). Name the industry, never the company. The FAQ results answer likewise says "a product analytics platform" ($2M+) and "a SalesTech platform" (~15%). The source fact: a SalesTech platform shipped features faster, and its end users saw about 15% more revenue per rep/campaign.
         - "Teams that scale": "Playbooks, onboarding and an SE certification program."
       - Credentials card: "6 AWS credentials" (non-breaking space), with "Professional, Specialty, Associate and TechU · verified on Credly". TechU is a graduate badge, not a certification.
       - FAQ "What does he write and speak about?" ends "…in published articles, CxO Institute boardrooms in Chicago and Palo Alto, and executive dinners in Seattle and Los Angeles." He hosted the boardrooms; at the dinners he was the featured solution expert.
       - Footer: "© 2026 Kevin Tran · Last updated December 2026" on the left. On the right, inline links: LinkedIn · GitHub (ktptran) · Resume.
       - Gradient on primary buttons only: hero "Connect on LinkedIn" and CTA "Get in touch". Nav Contact is an outline button (`#C084FC` border). The selected tab is `#2A1F3D` fill with a `#C084FC` border.
       - Tabs follow the WAI-ARIA tabs pattern:
         - Roving `tabindex` (0 on the selected tab, -1 on the others).
         - `aria-controls`/`aria-labelledby` between tabs and panels.
         - ←/→/Home/End switch tabs and move focus.
       - Pager: after Previous/Next, focus moves to the panels wrapper (`tabindex=-1`, `scroll-margin-top:88px`). It scrolls into view if its top is off-screen.
       - Card grids use `minmax(min(300px,100%),1fr)` so they never overflow below 348px.
       - Mobile (≤640px):
         - Nav links don't wrap (gap 16px, 14px type, smaller Contact pill).
         - Cards become rows with a 112px thumbnail on the left. This cuts the fixed Work height on phones by about half.
       - `color-scheme: dark`, and a 2px `#121212` ring behind the focus outline.
       - Project images: Kafka on EC2, AI inventory detection and Community web platform now use text-free icon cards, on a dark gradient with a purple line icon. They replace a SingleStore logo, a slide showing an old title and email, and a group photo of other people. Generate equivalents as local images under `public/images/projects/`; these are Kevin's own, so they may live in the repo.
     - **FAQ (Kevin, 2026-12-13): four questions.** "How do I reach Kevin Tran?" was dropped: the nav Contact, the "Get in touch" CTA and the footer links already cover it, and a fifth item left the two columns unbalanced. Put contact in JSON-LD (`sameAs`, plus `email` if Kevin wants) instead. Each answer opens with "Kevin Tran" so answer engines can quote it on its own. In order:
       1. Who is Kevin Tran?
       2. What results has Kevin Tran delivered?
       3. What has Kevin Tran built as a leader?
       4. What does Kevin Tran speak about?
       Copy the exact wording from the preview. Mirror all four in the FAQPage JSON-LD.
     - **Kept as is (Kevin, 2026-12-13):**
       - The closing CTA copy stays.
       - Contact stays mailto-only. Don't show the email as plain text, to avoid scraping.
     - **Leadership facts (Kevin, 2026-12-13):** he leads a team of 8 solutions engineers for Americas New Business, starting December 2026, and is based in Seattle, WA.
       - Hero tagline (Kevin's own words, final): "I lead a team of 8 Solutions Engineers for the Americas new business motion, turning real-time data and AI into revenue." It doesn't mention AWS; the About paragraph carries that now.
       - FAQ "Who is…" says "Seattle-based". FAQ "built as a leader" opens "Kevin Tran leads a team of 8 solutions engineers for Americas new business." with no date (see Round 5).
       - Footer: "© 2026 Kevin Tran · Seattle, WA · Last updated December 2026".
       - JSON-LD Person: add `homeLocation` (Place, "Seattle, WA", US). Add `jobTitle` "Manager, Solutions Engineering, Americas New Business".
     - **Text fills the layout width (Kevin, 2026-12-13).** Text that stopped short of the full-width cards beside it looked unfinished.
       - About paragraph: full width, as a lead at `clamp(1.0625rem, 0.95rem + 0.5vw, 1.25rem)` / 1.6. It is short, so the long line is fine.
       - FAQ: the section spans the full width. The Q&As sit in a 2-column grid (`repeat(auto-fit,minmax(min(420px,100%),1fr))`, gap 28px 48px). Each answer keeps a readable line length, and it drops to one column on phones.
       - The hero tagline keeps its 520px limit, because it sits beside the headshot.
     - **Round 5 (2026-12-13): re-review fixes.** All three reviewers re-read the page; these fixes went into the preview.
       - Role line: back to "Manager, Solutions Engineering · SingleStore" (Kevin, after the recruiter review).
       - Accuracy:
         - The $2M+ came from a migration (Kevin later specified: off legacy systems, at a MarTech platform), not POCs. Card: "A migration off legacy systems that saves one platform $2M+ a year."
         - FAQ results (superseded by Round 6): "His work moving a product analytics platform off Postgres cut its costs by $2M+ a year, and he helped a SalesTech platform ship features faster, lifting its users' revenue by about 15%."
       - Proof cards are no longer boxes. Each has a 2px `#9333EA` top rule and no background, so only clickable things look like cards. Gap 24px 32px.
       - Stats: the 228% label is "ACV attainment", with "President's Club H1 FY26" on a second line (13px, `#C084FC`). On phones the stats are rows (number 28px, label beside it).
       - FAQ: CSS columns (`columns:2 420px; column-gap:48px`, items `break-inside:avoid`) instead of a grid, so there are no gaps.
       - Mobile (≤640px):
         - The headshot moves above the name at 112px.
         - Sections are 56px apart (later tightened from 64px).
         - Card thumbnails keep 1.9:1 at 120px wide, so image text isn't sliced.
         - At ≤360px the nav tightens further.
       - Images:
         - Events images have `alt=""`, because the card title names the link and the alt text was being read first.
         - Hero alt is "Kevin Tran".
         - Project images sit on a `#1F1F23` surface, not white. They have width/height attributes plus `height:auto`; without `height:auto` the 316px attribute stretches them.
       - Card hover gives a `#1E1E22` background. The Work panels wrapper is `aria-label="Work items"` and shows a visible focus ring after Previous/Next. Its scroll respects `prefers-reduced-motion`.
       - Footer:
         - Each phrase is no-wrap (© 2026 Kevin Tran / Seattle, WA / Last updated…).
         - Links are quiet: `#ADB7BE`, 14px, a subtle underline, and a 24px-tall tap target.
       - Visible text uses curly apostrophes (’).
       - Stats second lines (Kevin, 2026-12-13), each 13px `#C084FC` under its label:
         - $14M+ "ARR influenced" / "AWS · SingleStore". Kevin added this, so it's an approved exception to the minimal-SingleStore rule.
         - 228% "ACV attainment" / "President's Club H1 FY26".
         - 25+ "Enterprise engagements & POCs" / "100% CSAT score". Kevin confirmed the CSAT belongs to these enterprise engagements.
       - Contact stays email (mailto) for both nav Contact and "Get in touch" (Kevin, 2026-12-13).
       - FAQ fine-tuning (Kevin, 2026-12-13):
         - "GTMTech" is one word everywhere.
         - Leader answer: "Kevin Tran leads a team of 8 solutions engineers for SingleStore’s Americas new business. Before that he led a GTMTech pod…". Naming SingleStore here is Kevin's choice.
         - "What does Kevin Tran speak about?": "Kevin Tran speaks about real-time data infrastructure for AI across different tech verticals. He’s spoken at executive boardrooms and dinners, and written the published articles listed above." Use no vertical list and no cities.
         - Results answer (superseded by Round 6), framed as a technical advisor on the product without naming SingleStore: "As a technical advisor on real-time data platforms, Kevin Tran has influenced $14M+ in ARR and reached 228% ACV attainment, earning President’s Club in H1 FY26. He guided a product analytics platform’s migration off Postgres that cuts its costs by $2M+ a year, helped a SalesTech platform ship features faster and lift its users’ revenue by about 15%, and architected the real-time attribution pipelines that helped an AdTech company get acquired."
       - Who-is answer ends "…who helps enterprises adopt real-time solutions for analytics and AI." The results answer is two paragraphs: the first ends at "…President’s Club in H1 FY26.", and the second starts "He guided…" (12px gap). Mirror both paragraphs as one text in FAQPage JSON-LD.
       - **Round 6 (Kevin, 2026-12-13):**
         - Hover states on everything clickable:
           - Nav links (`.navlink`): white text on a `#1E1E22` pill, 6px 10px padding.
           - Nav Contact: `#2A1F3D` fill with a lighter border.
           - Primary gradient buttons: `brightness(1.15)` and a 1px lift. Reduced motion drops the lift.
           - Secondary buttons: `#1E1E22` fill with a `#C084FC` border.
           - Unselected tabs and enabled pager buttons: a `#C084FC` border.
         - Card tags use a grey "|" separator instead of parentheses: "Aug 2026 | AdTech". Bind the "|" to the end of the description with `&nbsp;` so a wrapped tag never starts a line with "|".
         - Serial (Oxford) commas everywhere in visible copy: "background, results, and focus"; "AdTech, SalesTech, and MarTech"; "Professional, Specialty, Associate, and TechU".
         - FAQ results answer, two paragraphs:
           1. "As a technical advisor, Kevin Tran has influenced $14M+ in ARR and reached 228% ACV attainment." President's Club is dropped here because it felt out of place; it stays in the stats.
           2. "He guided a MarTech platform’s migration off legacy systems that cut its costs by $2M+ a year, helped a SalesTech platform lift its end users’ revenue by about 15%, and architected the real-time attribution pipelines for an AdTech company, which eventually led to its acquisition."
         - Closing CTA: "Let’s talk! Reach out to me about real-time AI, data modernization, or solutions engineering." (more inviting).
         - Projects: removed "Community web platform" because the site (chuathanhthan.org) is no longer available. Four projects remain.
       - **About AI line (Kevin, 2026-12-13):** "I build with AI every day, from prototype ideation to agentic development." It names no tool (Claude Code was removed). This also settles the open "AI tools wording" item.
       - **Footer and CTA (Kevin, 2026-12-13):** Remove the "Author page" footer link; the footer links are now LinkedIn · GitHub · Resume. The JSON-LD `sameAs` still lists the author page, since it is not visible. Keep the CTA text "Let’s talk! Reach out to me about real-time AI, data modernization, or solutions engineering." on one line on desktop (`white-space:nowrap` at ≥900px, `flex:1 1 auto`); it may wrap on mobile.
       - **Implementation notes (2026-12-13 build):** Work pagination stacks every page of every tab in one grid cell (only the current page is visible), instead of hiding off-page cards. The preview’s approach let the height change between Writing pages (1279/1346/949px at 1280 wide); the build holds it fixed. Lighthouse CI runs through `npx @lhci/cli@0.14.0` instead of a dev dependency. `sharp` was removed because images are unoptimized. The duplicate `tailwind.config.ts` was removed (Tailwind read the `.js` one).
       - **Founder and AEO reviews (Kevin approved, 2026-12-13):**
         - Proof card 2 ("Business value first") body becomes "Architected the real-time pipelines behind an AdTech company’s acquisition." The ~15% SalesTech result stays in the FAQ only.
         - Writing subheader becomes "Why AI in production fails on stale data, and how to fix it."
         - Speaking FAQ ends "…and written 13 published articles on the topic." Keep the count in sync with `data.tsx`, or generate it from the article count.
         - SingleStore may appear in the `<title>`, meta, OG and Twitter title and description (metadata, not visible copy). Title: "Kevin Tran | Manager, Solutions Engineering at SingleStore". Description: "Kevin Tran is Manager, Solutions Engineering at SingleStore, based in Seattle. He leads a team of 8 solutions engineers for Americas new business, turning real-time data and AI into revenue." Use the same strings in all of them.
         - **The AEO build spec is `docs/aeo-review.md`**, and it supersedes the older AEO section below where they differ. Follow it for: the final JSON-LD `@graph` (no `alternateName` "Kevin T. Tran", no SingleStore in `knowsAbout`, no email, 6 `hasCredential` entries with TechU as a badge); the robots meta with snippet settings on both tags; the robots.txt list, plus Applebot, Applebot-Extended and Perplexity-User; the www canonical with `metadataBase`; and one LinkedIn URL form, `https://www.linkedin.com/in/ktptran/`. Skip llms.txt.
         - Headshot: publish the new photo under a new filename, `public/images/kevin-tran-2026.jpg`, rather than overwriting `kevin-tran.jpeg`. Use it as the OG image (alt "Kevin Tran") until a 1200×630 card exists. Set `og:locale` to `en_US`.
         - Use one content-date constant in `data.tsx` for the footer "Last updated", JSON-LD `dateModified` and the sitemap `lastModified`. Wrap card dates in `<time>`.
         - Render all 13 articles, 4 events and 4 projects on the server; pagination only hides cards. The CI raw-HTML check must grep for the oldest article, "MySQL RDS Data Integration Into SingleStore".
         - Google FAQ rich results ended in May 2026. Keep the FAQPage markup anyway, for answer engines.
       - **Round 8 (Kevin + designer, 2026-12-13). This supersedes every earlier card-order and nav-underline note.**
         - Nav: no current-section underline. Kevin removed it; drop the IntersectionObserver and `aria-current` styling. The pill hover/focus stays.
         - Cards: no "|" separator. Kevin disliked it, and the designer recommended this layout. Order below the image:
           1. `.card-tag`: 13px/500 `#C084FC`, normal case.
           2. `.card-title`: 16px/600, white, `text-wrap:balance`, 2px bottom margin.
           3. `.card-sub`: 14px/1.5 `#ADB7BE`, `text-wrap:pretty`.
         - `.card-body` has 16px 18px 18px padding and a 6px gap (mobile: 12px 14px padding, 4px gap). There's no bottom-pinned line, so no dead space.
         - Each tag's internal " · " is bound to the word before it (`\u00a0· `), so a wrapped tag never starts a line with a dot.
         - Writing: "AdTech" / title / "Aug 2026". Events: "CxO Institute · Chicago" / title / "Nov 2026". Projects: "AWS CDK · MySQL" / title / description.
       - **Round 7 (2026-12-13): final polish from all three reviewers.** Where any earlier note conflicts with this round, this round and the preview win.
         - Nav (the designer's recommendation, which Kevin asked for):
           - `.navlink` is a full pill: 36px min-height, 0 12px padding, 999px radius.
           - Hover and `:focus-visible` both show a `#1E1E22` fill and white text. Focus also gets a 2px `#C084FC` outline.
           - The current section shows a static 2px `#C084FC` underline (`aria-current="location"`), set by one IntersectionObserver on #about/#work/#faq with `rootMargin: -88px 0px -60% 0px`.
           - Don't use an animated underline or a bare colour shift.
           - Nav Contact hover/focus: `#2A1F3D` fill with a `#C084FC` border.
         - Buttons change colour, never position: primary `brightness(1.12)` with no lift. Unselected tabs get a `#1E1E22` hover fill like the pager. Reduced motion removes the transitions.
         - Mobile nav stays one row at 375px: gap 4px and link padding 0 8px (≤360px: gap 2px, padding 0 6px).
         - Card meta: `{{desc}}&nbsp;<span aria-hidden>|</span>&nbsp;<span purple>{{tag}}</span>`. The "|" is glued to the words on both sides, so it never starts or ends a line alone. The tag itself may wrap; a `nowrap` tag overflowed the 375px cards.
         - `text-wrap: pretty` on p, proof-card and stat text; `text-wrap: balance` on h1, h3 and the role line. These prevent orphans such as "~15%." and "SingleStore".
         - Text extraction: there's a real space between adjacent spans (stat label and subline, card title and meta), so crawlers don't read "ARR influencedAWS".
         - Serial commas in Events titles: "data, analytics, and AI"; "frame, ad, and interaction". Article titles use curly apostrophes (Platform’s, Wasn’t).
         - FAQ: the last items' 28px margin is cancelled (`.faq-cols{margin-bottom:-28px}`), so the gap to the CTA is 80px.
         - Footer: 14px on both sides, `align-items:center`, and grey "·" separators between "© 2026 Kevin Tran · Seattle, WA · Last updated December 2026".
         - Mobile CTA padding is 24px. The disabled pager text is `#71717A`, for contrast.
         - Kevin-confirmed facts the reviewers questioned; keep them as they are:
           - the 100% CSAT applies to the 25+ enterprise engagements
           - "GTMTech" is one word
           - SingleStore appears in the ARR subline and the leader FAQ
           - "…which eventually led to its acquisition" is Kevin's wording
           - "Solutions Engineers" is capitalized in the hero (Kevin's wording)
       - Section spacing: 80px between sections on desktop (was 96) and 56px on mobile (was 64). The CTA margin matches.
       - Kevin's copy decisions after the re-review:
         - The leadership FAQ drops the start date: "Kevin Tran leads a team of 8 solutions engineers for Americas new business. Before that he launched…". The December 2026 date stays in the career table and the JSON-LD only.
         - The "Teams that scale" card reads "Playbooks, repeatable POC flywheels, and an SE certification program." (Kevin's wording), so "team of 8" appears only in the hero and the FAQ.
         - The FAQ results answer adds the AdTech outcome: "…and he built the real-time attribution pipelines that helped an AdTech company get acquired." The company stays unnamed.
         - All five projects use the dark-gradient icon cards: MySQL is a database→database sync icon, and the appointment study is a bar chart with a trend line. Generate local equivalents under `public/images/projects/`.
     - **Card layout (Kevin, 2026-12-13, revised):** to cut dead space, every card below the image is:
       1. Title (16px/600, white).
       2. 10px gap.
       3. One line of description (14px, `#ADB7BE`) with the tags inline after a grey "|" separator (Round 6/7; parentheses are superseded), in purple (`#C084FC`).
       - Writing: "Aug 2026 (AdTech)". Events: "Nov 2026 (CxO Institute · Chicago)". Projects: "CDK-deployed pipeline from Amazon RDS MySQL. (AWS CDK · MySQL)".
       - There is no separate bottom tag line and no `margin-top:auto`.
     - **FAQ and inline links (Kevin, 2026-12-13):**
       - FAQ questions are 18px/600 and answers 17px, the same size as the subheaders.
       - Text links inside a sentence (for example "LinkedIn or email" in the FAQ) must look like links: `#C084FC`, 1px underline offset 3px, weight 500, turning white on hover. Plain-colored links read as body text.
     - **Fixed Work height (Kevin, 2026-12-13):** switching tabs or pages must never change the height of the Work section.
       - Render all three tab panels, and all three subheaders, in one CSS grid cell (`display:grid` on the wrapper, `grid-area:1/1` on each child). Hide the inactive ones with `visibility:hidden` and `aria-hidden="true"`; this also takes them out of the tab order. The area is then always as tall as the tallest panel.
       - Inactive panels hold their first page (up to 6 cards), so they reserve the same space.
       - The pager row is always in the layout. It is hidden with `visibility:hidden` on tabs with 6 items or fewer, never removed.
       - Each panel's grid uses `grid-auto-rows:1fr` so cards in a row share one height.
       - Each panel also needs `align-self:start`. Without it the panel stretches to the full stacked height, and a lone card (Writing page 3) grows to twice its normal height. Test a last page holding one card.
       - This also keeps every card in the server HTML, which is the AEO requirement below.
     - **Pagination (Kevin, 2026-12-13):** each Work tab shows at most 6 cards, newest first, so all three tabs stay the same height.
       - Below the grid: a "Showing 1–6 of 13" count (`aria-live="polite"`, tabular-nums), then Previous / "Page 1 of 3" / Next buttons. At either end the button that can't move gets `aria-disabled` and a dimmed style.
       - Hide the controls when a tab has 6 items or fewer; today only Writing (13) needs them.
       - Switching tabs resets to page 1.
       - SEO/AEO: every article link must stay in the server HTML. Render all items and hide the ones off the current page with client state, or link to `?page=2`. Never fetch the later pages only on click.
     - `:focus-visible` gets a 2px `#C084FC` outline with a 3px offset.
     - The sticky nav is 80% opaque with an 8px backdrop blur.
     - Hover transitions run 150ms ease-out, and all motion stops under `prefers-reduced-motion`.
2. **Port the approved preview to the real site.** Work on the branch `content-refresh-2026`. The approved preview is the spec for layout, copy and order. This brief is the spec for facts, the decisions Kevin has made, and the AEO requirements. If the preview and the brief disagree on a fact, the brief wins, and the PR says so.
   - Keep the existing stack: Next.js app router, Tailwind, and the current palette (`primary` = purple, `secondary` = pink, `#121212` background, `#ADB7BE` body text).
   - Move all content into `data/data.tsx`, so that later content updates are data-only edits.
   - Prefer Server Components. Keep `"use client"` only for the parts that are truly interactive, such as the navbar's mobile menu. That keeps all the text in the server-rendered HTML (AEO technical requirement 1).
   - Remove dependencies that nothing uses any more (for example `react-animated-numbers` or `react-type-animation`, if they're dropped). Don't upgrade Next or any other dependency without Kevin's say-so.
3. **Verify before the PR.**
   - `npm run build` and `npm run lint` both pass cleanly.
   - Check the page at 1280px and 390px wide against the preview.
   - Fetch the built page's raw HTML (for example with `curl` against `next start`) and confirm the name, the role, the metrics and the article titles all appear in it.
   - Validate the JSON-LD.
   - Run Lighthouse for SEO and accessibility, and put the scores in the PR.
4. **PR.** Open it from `content-refresh-2026` with the Needs Kevin checklist, screenshots and the verification results. Kevin merges, and merging is the deploy.

## CI/CD and code practices

Kevin asked on 2026-12-13 for CI/CD best practice throughout. Ship these in the same PR:

- **Branch and PR flow.** Keep work on feature branches, with small, focused commits using conventional prefixes (`feat:`, `fix:`, `docs:`, `chore:`, `refactor:`), the same as the repo's history. Never push to `master`, which deploys through Amplify.
- **PR checks in GitHub Actions.** Add `.github/workflows/ci.yml`. It runs on `pull_request` and on pushes to non-master branches, with Node pinned through `.nvmrc` and npm caching. Steps, all in `frontend/`:
  1. `npm ci`
  2. `npm run lint`
  3. `npx tsc --noEmit`
  4. `npm run build`
  5. Lighthouse CI against `next start`, asserting SEO ≥ 0.95 and accessibility ≥ 0.95 (`lighthouserc.json`).
  6. A placeholder guard that fails the build if `CONFIRM`, `[YOUR`, `TODO` or `NEEDS REVIEW` appears in `src/`.
  7. A raw-HTML check: `curl` the started app and `grep` for "Kevin Tran", the role and an article title, so the AEO requirement can't silently break again.
  Amplify stays the only deploy path, and CI never deploys.
- **Scripts.** Add `typecheck` and `ci` scripts to `package.json`, so a run on a laptop matches a run in CI.
- **Types and structure.**
  - Type the content in `data.tsx` (no `any`; the current components use `any` widely), and type the JSON-LD with `schema-dts`.
  - Keep components small and presentational, with all content in data.
  - Server Components by default; `"use client"` only for the nav menu and the Work tabs.
- **Accessibility as a gate:** real buttons and links, alt text, visible focus states, and contrast of at least 4.5:1. The Lighthouse step enforces it.
- **Dependencies.** Remove anything unused. Don't bump versions in this PR, and leave Next 14.1 as it is. Commit `package-lock.json`.
- **Secrets.** Never commit `.env` or `scripts/secret_env.sh`; `.gitignore` already covers them, so keep it that way.
- **Merge rule (Kevin sets this in GitHub).** Protect `master`: require the CI check to pass and require a PR before merging.

## Agent tooling

Researched 2026-12-13 against GitHub (repo stats and READMEs). The aim is to verify more reliably while spending fewer tokens.

**Installed 2026-12-13 (user scope):** the `typescript-lsp` and `frontend-design` plugins from claude-plugins-official.
- `typescript-lsp` adds about 0 tokens to each session. Its `typescript-language-server` binary (6.1.0) is installed in the user npm prefix `~/.npm-global`, which `~/.zshrc` puts on the PATH. Restart Claude Code to pick it up.
- The project tools below (schema-dts, Lighthouse CI, Playwright) get installed as part of the implementation PR.

| Pick | What it saves | Setup |
|---|---|---|
| **Playwright CLI + skill** (microsoft/playwright-cli) | Checks the page through its accessibility tree (`snapshot --depth=N`) instead of screenshots. It's a CLI, so no MCP tool schemas load into every session. | `npm i -g @playwright/cli@latest && playwright-cli install --skills` (project skill) |
| **schema-dts** (google/schema-dts) | Types the JSON-LD, so mistakes show up as short `next build` errors with no validator round trip. | `npm i -D schema-dts` in `frontend/` |
| **Lighthouse CI** (`@lhci/cli`) | One command checks SEO and accessibility, and reports pass or fail per check. | `npm i -D @lhci/cli` plus a `lighthouserc` checking only the SEO and accessibility categories |
| **Context7** (upstash/context7) | Fetches the Next 14 docs for `metadata`, `robots.ts` and `sitemap.ts`, so nobody pastes docs in. | `npx ctx7 setup --claude`, CLI + skill mode (user-scoped) |
| **typescript-lsp** and **frontend-design** plugins (anthropics/claude-plugins-official) | Navigates by symbol instead of reading whole files, and guides porting the mock into components. | `/plugin marketplace add anthropics/claude-plugins-official`, then install both |

Don't use these:
- **next-devtools-mcp:** needs Next 16+.
- **Serena, Repomix, ast-grep:** too much for a site this size, and Repomix *adds* tokens.
- **Stale structured-data validators.**
- **Playwright MCP and Chrome DevTools MCP together:** they double the tool-schema cost.

**Token discipline:**
- Read only the summary lines of build and Lighthouse output.
- Use accessibility snapshots for checks, and take screenshots only for the final side-by-side with the preview.
- Grep instead of opening whole files.
- Before the PR, grep for `CONFIRM`, `[YOUR`, `TODO` and `NEEDS REVIEW`, so no placeholder ships.

## Who Kevin is now (source of truth)

**Current role:** Kevin confirmed this on 2026-12-13. It's newer than his LinkedIn, which still says Senior Solutions Engineer.
- **Formal title:** Manager, Solutions Engineering, Americas New Business, at SingleStore. Use this exact wording in the career/experience list.
- **What the role is:** he heads solutions engineering for the Americas New Business segment. The hero uses the shorter, more general "Manager, Solutions Engineering · SingleStore" (Kevin's choice, 2026-12-13). Never write "Head of Solutions Engineering, SingleStore", because that would read as company-wide.

**Positioning, in one line:** He leads SingleStore's Americas New Business solutions engineering team and helps enterprise teams turn real-time data and AI into revenue, from executive discovery through to production adoption.

### Career

| When | Role | Org | Highlights |
|---|---|---|---|
| Dec 2026 to now | Manager, Solutions Engineering, Americas New Business | SingleStore | Leads a team of 8 solutions engineers for Americas New Business (Kevin, 2026-12-13). |
| Apr 2026 to **confirm** | Senior Solutions Engineer, GTM Tech & EdTech Lead | SingleStore | Leads the modernization of SingleStore Spaces into a product-led-growth, self-guided enablement platform. Influenced $3M+ in revenue across strategic and enterprise accounts. Onboarded 4 SEs and built a certification program for future SE/FDE hires. |
| Jun 2024 to Apr 2026 | Strategic Solutions Engineer | SingleStore | Influenced $10M+ ARR through 25+ engagements and POCs. Launched a GTMTech pod (AdTech, SalesTech, MarTech). Field events reached 52% attendee-to-first-meeting and 63% meeting-to-opportunity conversion. President's Club H1 FY26, with $2M+ ACV closed. |
| Jul 2020 to Jun 2024 | Solutions Architect (independent) | ktptran LLC | Built AWS architectures for 5 startup clients (100% client satisfaction) and onboarded 25 early-stage teams to AWS. |
| Jan 2021 to Feb 2023 | Solutions Architect | Amazon Web Services | Built 6 full-stack React prototypes and turned 3 into 1-click deployable solutions. Internal quality tooling produced 5,000+ automated recommendations across 50+ projects. Taught IaC (CDK/CloudFormation) to 50+ SAs. Interviewed 25+ TechU candidates. |
| 2018 to 2020 | IT Help Desk | UW College of Education | |

Education: B.S. Computational & Applied Mathematics, University of Washington (2020). A.S. Physics, Math & CS, Edmonds College.

### Headline results (from LinkedIn About)

**Rule: name no customers anywhere on the site.** Kevin decided this on 2026-12-13. Describe each customer by its industry only. Don't add details that would identify it, such as the parent company, the acquirer or the exact product.

- 228% ACV attainment and President's Club H1 FY26
- **A SalesTech platform:** about a 15% average revenue lift per rep/campaign, enabled by faster product innovation
- **A MarTech platform:** $2M+ in annual cost savings by migrating off legacy systems. Kevin corrected this on 2026-12-13; LinkedIn's wording was "product analytics platform … off Postgres". Use his version.
- **An AdTech company:** built the real-time, high-volume pipelines behind its performance-ad attribution and helped it get acquired. Kevin approved the "helped a company get acquired" framing. Don't name the company or the acquirer, and leave out any deal size.
- Built repeatable enterprise adoption playbooks that shorten time-to-value

## Writing: 13 articles on the SingleStore blog

Author page: https://www.singlestore.com/blog/author/kevin-tran/

**This list is complete.** On 2026-12-13 every page of singlestore.com/blog was scanned: 40 index pages, 794 posts. Exactly 13 credit Kevin, the same 13 as his author page, and each one's `article:author` tag confirms it. If you add articles later, re-check the author page first.

**Use the data file. Don't re-scrape.** [docs/content/singlestore-articles.json](content/singlestore-articles.json) holds, for each article: title, URL, publish date, read time, series, summary (the article's own meta description, to use word for word as the card text), card image, in-article figures, and the sources the article cites.

**Images: link to SingleStore's own copies. Never copy them into this repo.** Kevin decided this on 2026-12-13, to avoid keeping a second copy.
- `card_image` in the JSON is the full singlestore.com URL of each article's share image (1200×630, with SingleStore branding and the title). Use that URL directly as the thumbnail, and link each card to the article.
- No visible credit line (Kevin, 2026-12-13): each card links to the original article, and the image loads from singlestore.com.
- `next.config.mjs` already sets `images: { unoptimized: true }`, so `next/image` should load the outside URLs without a `remotePatterns` entry. Confirm the thumbnails show in `npm run build` / `npm run dev`. If they don't, add `remotePatterns` for `www.singlestore.com` under `/assets/img/**` rather than downloading the files. Give each image width and height so the layout doesn't jump while it loads, and set `alt` to the article title.
- If a SingleStore image URL stops working, show a plain text card with no image. Never swap in a local copy.
- The diagrams inside the articles are listed under `figures` in the JSON. They don't go on the site unless Kevin asks.

Suggested build: add an `articlesData` export to `data.tsx` from the JSON. Render a Writing section grouped by `series` (`adtech`, `edtech`, `salestech-revops`, `hands-on`), newest first, each card showing the image, title, date, read time and summary. Open the links in a new tab, the same way the project cards do.

The articles fall into these series:

**AdTech architecture series (Jul to Aug 2026)**
- Feeding fresh context to the models that spend the money (Aug 17, 2026): https://www.singlestore.com/blog/fresh-context-ad-models/
- Graph database or distributed SQL for identity resolution? (Aug 14, 2026): https://www.singlestore.com/blog/graph-vs-distributed-identity/
- Serving advertiser dashboards to thousands of partners at once (Aug 14, 2026): https://www.singlestore.com/blog/advertiser-dashboard-concurrency/
- Resolving identity across a billion devices without a nightly batch (Aug 3, 2026): https://www.singlestore.com/blog/identity-resolution-without-nightly-batch/
- How fresh is ad data by the time anyone can query it? (Jul 20, 2026): https://www.singlestore.com/blog/ad-data-freshness/
- Why ad platforms end up running six databases to answer one question (Jul 9, 2026): https://www.singlestore.com/blog/adtech-serving-layer-sprawl/

**EdTech series (Apr to May 2026)**
- Why Real-Time EdTech Needs Security Built In, Not Bolted On (May 28, 2026): https://www.singlestore.com/blog/edtech-data-security-student-privacy-rbac-ferpa-compliance/
- 4 AI Use Cases Exposing Your Learning Platform's Data Gap (May 21, 2026): https://www.singlestore.com/blog/4-ai-use-cases-exposing-your-learning-platform-s-data-gap/
- Going Digital Wasn't Enough: The Feedback Loop Most EdTech Platforms Never Fixed (Apr 20, 2026): https://www.singlestore.com/blog/edtech-real-time-adaptive-learning-vs-batch/

**SalesTech, RevOps and agentic AI (Jan to Apr 2026)**
- Why Real-Time Analytics Is the Next Battleground for Revenue Operations Platforms (Apr 7, 2026): https://www.singlestore.com/blog/why-real-time-analytics-is-the-next-battleground-for-revenue-operations-platforms/
- Driving Smarter Revenue with Agentic AI: 5 Lessons from Early Adopters (Mar 25, 2026): https://www.singlestore.com/blog/driving-smarter-revenue-with-agentic-ai-5-lessons-from-early-adopters/
- Why Data Speed Sets SalesTech Companies Apart (and What to Do About It) (Jan 21, 2026): https://www.singlestore.com/blog/why-data-speed-sets-salestech-companies-apart/

**Hands-on**
- MySQL RDS Data Integration Into SingleStore (Nov 4, 2024): https://www.singlestore.com/blog/mysql-rds-data-integration-into-singlestore/ (companion repo: https://github.com/s2-ktran/mysql-rds-singlestore)

Not Kevin's: "Build and Deploy an App Prototype with an AI Agent using MCP" is by Michael Cargian. Search results show it next to Kevin's name, but leave it out.

## Speaking

- **CxO Institute Chicago**, 18 Nov 2026, Chicago Booth Gleacher Center. Kevin hosted a CDO boardroom on real-time intelligence (operational data and analytics in one place, intelligence inside workflows, scaling real-time AI). SingleStore recap: https://www.linkedin.com/posts/singlestore_ai-is-moving-to-the-point-of-action-most-activity-7533560866747662337-L487 · Kevin's post: https://www.linkedin.com/posts/ktptran_excited-to-host-another-cxo-session-and-share-activity-7528503085489434625-WejI
- **CxO Institute West Coast**, 30 Sep 2026, Stanford Faculty Club, Palo Alto. Boardroom session "Real-Time Intelligence: Connecting Enterprise Data, Analytics and AI": https://www.linkedin.com/posts/cxoinstitute_cxoinstitute-paloalto-sanfrancisco-activity-7510431904249298944-1iOt
- **AI Readiness: Why Scaling AI Starts with Smarter Data**, 29 Oct 2025, executive networking dinner at Aerlume, Seattle, run by Common Sense Events. Kevin was listed as the "Solution Expert" (Solutions Engineer, SingleStore). Event page: https://www.commonsense.events/events/nl25-singlestore-ai-readiness-12/ · Image, linked from their server and never copied: https://www.commonsense.events/wp-content/uploads/2025/07/Featured-Image_Singlestore-Oct-29.jpg
- **AI in Media: How to Make Every Frame, Ad, and Interaction Smarter**, 25 Jun 2025, executive networking dinner at Verse, Los Angeles (Toluca Lake), run by Common Sense Events and co-hosted with Google Cloud. Kevin was listed as a "Solution Expert" (Solutions Engineer, SingleStore). Event page: https://www.commonsense.events/events/nl25-singlestore-ai-in-media/ · Image (the event's title card; link it, never copy it): https://www.commonsense.events/wp-content/uploads/2025/03/Featured_Singlestore-June-25.jpg
- **CxO Institute Advisory Faculty**, which is how CxO Institute lists Kevin: https://cxo-institute.com/community/speakers/210 (it shows the older title, Lead Solutions Engineer). Use it as the credential line in the Events panel.
- **Tab name:** on the site this tab is **Events** (Kevin, 2026-12-13), with the intro "Executive roundtables I've hosted for SingleStore. Advisory Faculty, CxO Institute."
- **Not found (2026-12-13):**
  - singlestore.com/events lists no speakers.
  - The webinar pages on events.singlestore.com return 403 to automated fetches.
  - Web searches found no other SingleStore events naming Kevin.
  - His LinkedIn mentions customer webinars, field events and technical workshops, but none are public with links. Add them only if Kevin supplies them.

## AEO: make the site easy for answer engines to cite

**Goal.** When someone asks ChatGPT, Perplexity, Claude, Gemini or Google's AI Overviews "who is Kevin Tran at SingleStore?" or "who writes about real-time data for AdTech?", the answer should be correct, and should cite ktptran.xyz and his SingleStore articles. AEO is short for answer engine optimization. GEO (generative engine optimization) is a near-synonym.

**Where this comes from.** 27 sources were read on 2026-12-13 (listed at the end of this brief). They fall into two groups:
- *Primary sources:* Google's own guide to its AI features, Google's ProfilePage documentation, OpenAI's crawler documentation, the llms.txt proposal and the GEO research paper (Aggarwal et al.).
- *Industry guides:* 22 articles by agencies and tool vendors.

The vendors stress tactics such as FAQs, schema markup and llms.txt. Google's guide says the opposite: its AI features run on its normal search systems, special files and markup aren't needed, and original expert content and a sound technical setup matter most. Everything below either works under both views or is labelled as low-impact.

### What a crawler sees today (checked on the live site, 2026-12-13)

Most AI crawlers, such as OAI-SearchBot and PerplexityBot, read the raw HTML and don't run JavaScript. The live HTML gives them this:
- **The `<h1>` reads "Hello, I'm" and nothing more.** Kevin's name is typed in by `TypeAnimation` after the page loads, so it never appears in the HTML. This is the single worst gap: the page never states whose page it is.
- **The metrics strip reads "+ Projects $ M+ ARR Generated % Avg CSAT".** It has no numbers, because `AnimatedNumbers` is loaded with `ssr: false`.
- **Search previews are switched off.** The robots meta tag is `index, nofollow, noarchive, nosnippet, noimageindex, nocache`. Google states that a page must be eligible to show a snippet before it can appear in AI Overviews or AI Mode, so `nosnippet` rules the site out entirely.
- **`/robots.txt` and `/sitemap.xml` both return 404.**
- **The headshot's alt text is "hero image"**, and the share image's alt text is "Opengraph Image".

### Technical requirements (do all of these)

1. **Make all the important text part of the server-rendered HTML.**
   - The `<h1>` must be the plain text "Kevin Tran".
   - The role line and tagline are plain text too.
   - If the typing animation stays, it goes below the static text as decoration, marked `aria-hidden="true"`. The static text must still say everything on its own.
   - The metrics show their final values in the HTML. The count-up animation can run on top of that, but must not replace it. This also removes the `parseInt("4.1")` bug.
2. **Robots meta** (`layout.tsx`): set `index: true, follow: true`, with `googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large' }`. Remove `nosnippet`, `noimageindex`, `noarchive`, `nocache` and `nofollow`. Kevin asked for an AEO-ready site on 2026-12-13, which makes this the right default, and he reviews it in the PR.
3. **`robots.txt`.** Add `frontend/src/app/robots.ts`. It allows all crawlers and links to the sitemap. List these answer-engine crawlers explicitly as allowed:
   - Googlebot and Bingbot
   - OAI-SearchBot and ChatGPT-User
   - PerplexityBot
   - Claude-SearchBot and Claude-User

   Model-training crawlers (GPTBot, ClaudeBot, Google-Extended, CCBot) are also allowed by default, so that models learn who Kevin is. That choice is on the Needs Kevin list.
4. **Sitemap.** Add `frontend/src/app/sitemap.ts` covering the home page, with `lastModified` set to the build date.
5. **A single host and canonical URL.** `meta.URL` is `https://ktptran.xyz`, but the site is served at `https://www.ktptran.xyz`. Check which host redirects to which, then set `metadataBase` and `alternates.canonical` to the host that actually serves the page.
6. **Semantic structure.**
   - Exactly one `<h1>`, plus an `<h2>` for each section: About, Writing, Speaking, Projects, FAQ.
   - Use `<section id=…>` for sections, `<article>` for each card, and `<time dateTime=…>` for every date.
   - Make the footer year dynamic (it is hard-coded as © 2024), and add a visible "Last updated: <Month YYYY>" line.
7. **Alt text.**
   - Headshot: "Kevin Tran, solutions engineering leader at SingleStore".
   - Share image: describe what the image shows.
   - Article thumbnails: the article title.
8. **Structured data.** Add one JSON-LD `<script type="application/ld+json">` in `layout.tsx` (or `page.tsx`) holding a `ProfilePage` whose `mainEntity` is a `Person`. Google says this isn't required for AI features. It's still cheap, it's what the ProfilePage documentation describes, and it gives every engine one unambiguous statement of who this Kevin Tran is. That matters because search results return several different people called Kevin Tran. Start from this template, and fill it only with facts from this brief:

```json
{
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  "url": "https://www.ktptran.xyz/",
  "dateModified": "<build date, ISO 8601>",
  "mainEntity": {
    "@type": "Person",
    "@id": "https://www.ktptran.xyz/#kevin-tran",
    "name": "Kevin Tran",
    "alternateName": ["Kevin T. Tran", "ktptran"],
    "jobTitle": "Manager, Solutions Engineering, Americas New Business",
    "description": "Kevin Tran leads Solutions Engineering for Americas New Business at SingleStore, helping enterprises turn real-time data and AI into revenue.",
    "url": "https://www.ktptran.xyz/",
    "image": "https://www.ktptran.xyz/images/kevin-tran.jpeg",
    "worksFor": { "@type": "Organization", "name": "SingleStore", "url": "https://www.singlestore.com" },
    "alumniOf": { "@type": "CollegeOrUniversity", "name": "University of Washington" },
    "knowsAbout": ["Real-time analytics", "Real-time AI", "Solutions engineering", "Data architecture", "SingleStore", "Apache Kafka", "Retrieval-augmented generation", "AWS", "Infrastructure as code", "AdTech data platforms", "EdTech data platforms", "SalesTech and RevOps analytics"],
    "sameAs": [
      "https://www.linkedin.com/in/ktptran/",
      "https://github.com/ktptran",
      "https://github.com/s2-ktran",
      "https://www.singlestore.com/blog/author/kevin-tran/"
    ]
  }
}
```

   Validate it with Google's Rich Results Test and the schema.org validator, and paste both results into the PR. Add `FAQPage` markup that mirrors the four visible Q&As word for word (Kevin's FAQ decision, 2026-12-13). Google limits FAQ rich results to government and health sites, but other answer engines still parse it, and it costs nothing.
9. **`llms.txt` (low impact, optional).** Google says it doesn't use this file. Some other AI agents might. If you add it, put a short Markdown fact sheet at `frontend/public/llms.txt`, following llmstxt.org: an H1 with the name, a one-line blockquote summary, and link lists for Writing, Speaking and Profiles. It must be built from the same facts as the page, so update both together.

### Writing rules for every piece of copy

These are what the sources agree on, Google included:
- **Lead with the answer.** The first sentence of each section stands on its own as a fact someone could quote. It names Kevin Tran, says what he does, says where, and gives a number when one applies.
- **Be specific and non-generic.** Use real numbers, real topics and real venues, all of them already sourced in this brief. Google singles out "non-commodity" first-hand expertise. His articles and talks are that evidence, so link them.
- **Use one consistent set of facts.** Name, title, employer and positioning must read the same on the page, in the JSON-LD, the meta tags and llms.txt. Off the site, they should match LinkedIn and the SingleStore author page too (see Off-site actions).
- **Question-style headings only in the FAQ.** Elsewhere, use plain section headings.
- **Show dates and authorship.** Every article and talk shows its date, and the page shows when it was last updated.
- **Don't do any of these.** Keyword stuffing. Extra pages written for search-query variations (Google treats that as scaled content abuse). Invented mentions. Any claim not sourced in this brief.

### Draft copy (superseded by the preview, kept for reference)

**Kevin asked for shorter, more general copy (2026-12-13). Take the wording from the approved preview, not from this section.** This section stays as the fact source behind that wording.

Original guidance: If something must change for the layout, keep the facts and the answer-first structure.

**`<title>`:** Kevin Tran | Solutions Engineering Leader at SingleStore

**Meta / OG description:** Kevin Tran leads Solutions Engineering for Americas New Business at SingleStore, helping enterprises turn real-time data and AI into revenue.

**Hero**
- H1: **Kevin Tran**
- Role line: Manager, Solutions Engineering, Americas New Business · SingleStore
- Tagline: I help enterprise teams turn real-time data and AI into measurable revenue, from the first executive conversation through production.
- Buttons: Connect on LinkedIn · Resume. Keep the existing links until Kevin supplies a new resume.

**Metrics strip** (final pick pending Kevin; these are the defaults): **$10M+** ARR impacted · **228%** ACV attainment, President's Club H1 FY26 · **25+** enterprise engagements · **13** published articles

**About**
> I'm Kevin Tran, Manager of Solutions Engineering for Americas New Business at SingleStore. I lead the solutions engineers who help enterprises adopt real-time analytics and AI, and I stay close to the work: executive discovery, architecture reviews, proofs of concept and production rollouts.
>
> Since joining SingleStore in 2024, I've contributed to more than $10M in ARR across 25+ enterprise engagements, earned President's Club for H1 FY26 with 228% ACV attainment, and built the discovery and benchmarking playbooks our team uses with AdTech, SalesTech, MarTech and EdTech companies. That work has produced about a 15% average revenue lift per rep for a SalesTech platform, more than $2M a year in savings for a product analytics platform that moved off Postgres, and real-time attribution pipelines that helped an AdTech company get acquired.
>
> Before SingleStore, I was a Solutions Architect at Amazon Web Services, where I built full-stack prototypes for customers and taught infrastructure as code to more than 50 architects. I also ran my own AWS consultancy for startups. I studied Computational and Applied Mathematics at the University of Washington.
>
> I write about real-time data architecture on the SingleStore blog and host CxO roundtables on making AI pay off. Outside work, I read, run and write.

**Writing section intro:** Kevin Tran has published 13 articles on the SingleStore blog (2024–2026) about real-time data architecture for AI and analytics, including series on AdTech, EdTech, and SalesTech and revenue operations.

**Speaking section intro:** Kevin Tran hosts executive boardroom sessions for CxO Institute on connecting enterprise data, analytics and AI in real time.

**Projects section intro:** Hands-on builds from Kevin's AWS and SingleStore work, with source code on GitHub.

**FAQ section** (visible on the page, with an `<h2>` reading "FAQ" and each question as an `<h3>`; answers in plain text):
- **Who is Kevin Tran?** Kevin Tran is Manager of Solutions Engineering for Americas New Business at SingleStore, the real-time database company. He leads the solutions engineers who help enterprises adopt real-time analytics and AI. He was previously a Solutions Architect at Amazon Web Services.
- **What does Kevin Tran write about?** Real-time data architecture for AI and analytics. His 13 articles on the SingleStore blog cover data freshness and identity resolution in AdTech, real-time feedback loops and security in EdTech, and why data speed matters for SalesTech and revenue-operations platforms.
- **Where has Kevin Tran spoken?** He has hosted CxO Institute boardroom sessions for data and technology executives: at the Stanford Faculty Club in Palo Alto (September 2026) and at Chicago Booth's Gleacher Center (November 2026). Both covered connecting enterprise data, analytics and AI in real time. He was also a solution expert at SingleStore executive dinners on AI in media in Los Angeles (June 2025) and on AI readiness in Seattle (October 2025).
- **What results has Kevin Tran delivered?** At SingleStore he has contributed to more than $10M in ARR across 25+ enterprise engagements, and earned President's Club for H1 FY26 with 228% ACV attainment. Customer outcomes include about a 15% revenue lift per rep for a SalesTech platform and more than $2M in annual savings for a product analytics platform.
- **What certifications has Kevin Tran earned?** Six AWS credentials: Solutions Architect – Professional, Machine Learning – Specialty, Data Analytics – Specialty, Developer – Associate, SysOps Administrator – Associate, and AWS TechU graduate. Say "earned", never "holds": some may have expired.
- **How can I contact Kevin Tran?** Connect with him on LinkedIn (linkedin.com/in/ktptran) or use the Contact link on this page.

### Off-site actions (Kevin does these; the agent lists them in the PR)

Answer engines check facts across sources, so these matter about as much as the site itself:
- [ ] Update the LinkedIn headline and experience to the new role, and add ktptran.xyz as the website in Contact info and Featured.
- [ ] Ask SingleStore marketing to change his author-page title (currently "Solutions Engineer") and to add a short bio that links to ktptran.xyz and LinkedIn.
- [ ] Add ktptran.xyz to the GitHub profiles `ktptran` and `s2-ktran`.
- [ ] Verify the site in Google Search Console and Bing Webmaster Tools, and submit the sitemap. Use Search Console's AI features reports to measure results.
- [ ] Once a month, ask ChatGPT, Perplexity, Claude, Gemini and Google AI Mode "Who is Kevin Tran at SingleStore?" and "Who writes about real-time data for AdTech?". Note whether the answers are correct and whether they cite ktptran.xyz.

## What's stale on the site, and what to change

All site content lives in `frontend/src/app/data/data.tsx`, with copy hard-coded in the components. For items 1–3 and 7, the AEO section above takes precedence.

1. **Hero** (`HeroSection.tsx`). Replace the copy with the draft copy, and follow technical requirement 1 (static `<h1>`).
2. **Metrics strip** (`achievementData`, `AchievementsSection.tsx`). It currently shows `20+ Projects / $4.1M+ ARR / 100% CSAT`. Replace it with the metrics from the draft copy, rendered as text in the HTML (technical requirement 1).
3. **About** (`AboutSection.tsx`). Replace it with the draft About copy.
4. **Skills** (`skillsData`). The percentage bars look dated, and the list leaves out his current work. Add real-time analytics, SingleStore, Kafka/streaming, vector/RAG and AI agents, and keep AWS/IaC. Consider replacing the bars with plain grouped tags.
5. **Projects** (`projectsData`). Add a new **Writing** section and a **Speaking** section ahead of Projects. Keep the existing projects but move them lower, and consider adding `s2-ktran/kinesis-lambda-singlestore`, `s2-ktran/mysql-rds-singlestore` and `ktptran/ktptran-aws-quick-starts`.
6. **Nav** (`navLinks`). Add Writing and Speaking.
7. **Metadata** (`meta` in data.tsx and `layout.tsx`).
   - The title and description say "AWS Solutions Architect and Full-Stack Engineer". Use the draft `<title>` and description instead.
   - For robots, canonical and JSON-LD, follow technical requirements 2, 5 and 8.
   - The OG image `/images/projects/portfolio.png` is missing from `frontend/public/images/projects/`, so link previews are broken. Flag it, and add an image only if Kevin provides one.
8. **Certifications** (`certs`). Keep all six badges, including any that have expired. Kevin decided this on 2026-12-13. The only change allowed here is the typo fix "Data ANalytics" → "Data Analytics" in the alt text.
9. **Resume link** (Google Drive, hard-coded in `HeroSection.tsx`). It's probably outdated. Leave it, and flag it.

Out of scope unless Kevin asks: dependency upgrades (Next 14.1), CDK/infra changes, redesign.

## Needs Kevin (put this checklist in the PR)

Already decided (2026-12-13): the title is *Manager, Solutions Engineering, Americas New Business*, which is the head-of-SE role for that segment. No customers are named, the acquisition is described as "helped a company get acquired", and all certifications stay. Article images link to SingleStore's copies, and no visible credit line is needed because each card links to the original. The site is to be AEO-ready, which means removing `nosnippet` and the other preview blocks from the robots tag. Don't ask about these again.

- [ ] **Approve the draft copy** (title, description, hero, About, section intros, FAQ), or edit it.
- [ ] **AI training crawlers** (GPTBot, ClaudeBot, Google-Extended, CCBot): allowed by default. Keep them allowed, or block them? Answer-engine search crawlers stay allowed either way.
- [x] **Location:** Seattle, WA (Kevin, 2026-12-13). Added to the FAQ, the footer and JSON-LD `homeLocation`.

- [x] **Start date as Manager, SE, Americas New Business:** December 2026, team of 8 SEs (Kevin, 2026-12-13). It gets its own row.
- [ ] **Vector Capital buyout line** ("helping support SingleStore's growth buyout by Vector Capital"): keep it off the site unless Kevin approves it.
- [ ] **Metrics**: which 3 or 4 headline numbers to show.
- [ ] **New resume PDF** link.
- [ ] **OG/preview image** for link sharing. It also gives AI answers an image of Kevin to show.
- [ ] **Amplify redirect (Kevin):** in the Amplify console, change the ktptran.xyz → www redirect from 302 to 301.
- [x] **$14M+ subline (Kevin):** $4.1M of it predates SingleStore and includes ktptran LLC work. Is "AWS · SingleStore" accurate enough? Yes: Kevin confirmed it is accurate (2026-12-13).
- [x] **Headshot**: is `kevin-tran.jpeg` still current? Replaced (Kevin, 2026-12-13): use `~/Documents/kevin-updated-photo.jpeg` (400×400 JPEG, 28 KB). Copy it over `public/images/kevin-tran.jpeg` when porting. Ideally use a 600px+ source for sharp retina display at 280px.
- [ ] Any webinar recordings or talk links to add to Speaking.

## Known gap in this research

LinkedIn's activity feed requires a login, so only 2 of Kevin's own posts could be read: 17 Nov 2026 (CxO Chicago announcement) and 19 Aug 2026 (sharing his AdTech data-sync piece). Three posts by other accounts about him were also read. LinkedIn native articles (Pulse) came back empty. If Kevin exports his LinkedIn data (Settings → Data privacy → Get a copy of your data → Articles + Shares), use that export as the source for any posts section.

## AEO sources read (2026-12-13)

**Primary sources:**
- Google Search Central, "Optimizing your website for generative AI features on Google Search": https://developers.google.com/search/docs/fundamentals/ai-optimization-guide
- Google Search Central, "Profile Page (ProfilePage) structured data": https://developers.google.com/search/docs/appearance/structured-data/profile-page
- OpenAI, "Overview of OpenAI crawlers": https://developers.openai.com/api/docs/bots
- Jeremy Howard / Answer.AI, "The /llms.txt file" proposal: https://llmstxt.org/
- Aggarwal et al., "GEO: Generative Engine Optimization" (arXiv 2311.09735): https://arxiv.org/abs/2311.09735

**Industry guides:**
- Sentic: https://sentic.io/blog/answer-engine-optimization/
- Bigeye: https://www.bigeyeagency.com/insights/answer-engine-optimization-the-complete-guide-to-getting-your-brand-cited-by-ai-in-2026
- AirOps (LinkedIn): https://www.linkedin.com/pulse/answer-engine-optimization-aeo-your-complete-guide-2026-airopshq-px0be
- GrowthX: https://growthx.ai/learn/answer-engine-optimization-definition-tactics
- Hacking Demand: https://hackingdemand.com/blog/aeo-get-cited-by-ai-search-2026
- Pedowitz Group: https://www.pedowitzgroup.com/the-complete-guide-to-answer-engine-optimization-aeo
- eMarketed: https://emarketed.com/ai/a-practical-guide-to-optimizing-for-ai-search/
- Cross Globe Marketing: https://crossglobemarketing.com/blogs/geo-aeo-getting-your-brand-cited-by-ai-search/
- r/Agentic_SEO AEO checklist: https://www.reddit.com/r/Agentic_SEO/comments/1un70jo/the_aeo_checklist_for_2026_how_to_get_cited_by/
- Optimized Growth: https://optimizedgrowth.com/blog/answer-engine-optimization-2026-guide/
- Web Powerhouse: https://www.webpowerhouse.net/blog/answer-engine-optimization
- A Greater Star: https://agreaterstar.com/en/blog/seo-for-ai-search-engines-geo-aeo-2026/
- Pranjali Sawant, on research into AI citations (a visible byline beats markup): https://www.linkedin.com/posts/pranjalisawant_aivisibility-geo-brandstrategy-activity-7513297115440250880-56r_
- Webmaster Leo, AI SEO: https://www.webmasterleo.com/ai-seo/
- Seeqly glossary: https://seeqly.ai/glossary
- GetPicked glossary: https://www.getpicked.app/glossary
- Kiran Mondal, on llms.txt: https://www.linkedin.com/posts/kiranmondal_seo-aiseo-geo-activity-7495424942264643585-1m9P
- DevTune, AEO vs GEO vs SEO: https://devtune.ai/blog/aeo-vs-geo-vs-seo
- Mahabul Islam, AI search optimization guide: https://mahabulseo.com/ai-search-optimization-guide/
- MLforSEO, entity-based search: https://www.mlforseo.com/machine-learning-tutorials/entity-analysis/entity-based-search-in-the-llm-era/
- Single Grain, schema for AI SEO: https://www.singlegrain.com/artificial-intelligence/how-schema-for-ai-seo-improves-generative-search-visibility/
- AI Rank Lab, entity SEO: https://www.airanklab.com/blog/entity-seo-ai-search
