# Portfolio content refresh: brief for the update agent

Researched 2026-12-13. The live site (ktptran.xyz) was last updated around Oct 2024. Kevin's role, results and public profile have moved a long way since then.

## Your job and its limits

Update the site's content (and only the small code changes that content needs) so it reflects who Kevin is in Dec 2026. Stop before anything reaches the public.

- **Work on a new branch** (for example `content-refresh-2026`). Never commit to or push `master`. Amplify deploys automatically on every push to `master`, so a push there publishes the site.
- **Never run** `scripts/deploy.sh`, `scripts/teardown.sh`, `cdk deploy` or any `aws` command that changes anything.
- Verify locally: `cd frontend && npm ci && npm run build`, then `npm run dev` and check every section on desktop and mobile widths.
- Finish by pushing the branch and opening a PR (or leaving the branch for Kevin if he says not to push). The PR body must hold the **Needs Kevin** checklist below, with each item ticked or still open. Kevin approves and merges. Merging is the deploy.
- Every claim on the site must trace to a source in this brief. Don't invent metrics, customers or titles. If something here is marked **confirm**, put a placeholder or leave the current text, and list the item in the PR.

## Who Kevin is now (source of truth)

**Current role:** Kevin confirmed this on 2026-12-13. It's newer than his LinkedIn, which still says Senior Solutions Engineer.
- **Formal title:** Manager, Solutions Engineering, Americas New Business, at SingleStore. Use this exact wording in the career/experience list.
- **What the role is:** he heads solutions engineering for the Americas New Business segment. In the hero and bio, describe it this way, for example "leads Solutions Engineering for Americas New Business at SingleStore". Don't write "Head of Solutions Engineering, SingleStore" without the segment, because that would read as company-wide.

**Positioning, in one line:** He leads SingleStore's Americas New Business solutions engineering team and helps enterprise teams turn real-time data and AI into revenue, from executive discovery through to production adoption.

### Career

| When | Role | Org | Highlights |
|---|---|---|---|
| **confirm** start date, to now | Manager, Solutions Engineering, Americas New Business | SingleStore | Leads the SE team for Americas New Business. No public detail yet, so Kevin supplies the highlights (team size and so on), or the title stands on its own. |
| Apr 2026 to **confirm** | Senior Solutions Engineer, GTM Tech & EdTech Lead | SingleStore | Leads the modernization of SingleStore Spaces into a product-led-growth, self-guided enablement platform. Influenced $3M+ in revenue across strategic and enterprise accounts. Onboarded 4 SEs and built a certification program for future SE/FDE hires. |
| Jun 2024 to Apr 2026 | Strategic Solutions Engineer | SingleStore | Influenced $10M+ ARR through 25+ engagements and POCs. Launched a GTM Tech pod (AdTech, SalesTech, MarTech). Field events reached 52% attendee-to-first-meeting and 63% meeting-to-opportunity conversion. President's Club H1 FY26, with $2M+ ACV closed. |
| Jul 2020 to Jun 2024 | Solutions Architect (independent) | ktptran LLC | Built AWS architectures for 5 startup clients (100% client satisfaction) and onboarded 25 early-stage teams to AWS. |
| Jan 2021 to Feb 2023 | Solutions Architect | Amazon Web Services | Built 6 full-stack React prototypes and turned 3 into 1-click deployable solutions. Internal quality tooling produced 5,000+ automated recommendations across 50+ projects. Taught IaC (CDK/CloudFormation) to 50+ SAs. Interviewed 25+ TechU candidates. |
| 2018 to 2020 | IT Help Desk | UW College of Education | |

Education: B.S. Computational & Applied Mathematics, University of Washington (2020). A.S. Physics, Math & CS, Edmonds College.

### Headline results (from LinkedIn About)

**Rule: name no customers anywhere on the site.** Kevin decided this on 2026-12-13. Describe each customer by its industry only. Don't add details that would identify it, such as the parent company, the acquirer or the exact product.

- 228% ACV attainment and President's Club H1 FY26
- **A SalesTech platform:** about a 15% average revenue lift per rep/campaign, enabled by faster product innovation
- **A product analytics platform:** $2M+ in annual cost savings by migrating off Postgres
- **An AdTech company:** built the real-time, high-volume pipelines behind its performance-ad attribution and helped it get acquired. Kevin approved the "helped a company get acquired" framing. Don't name the company or the acquirer, and leave out any deal size.
- Built repeatable enterprise adoption playbooks that shorten time-to-value

## Writing: 13 articles on the SingleStore blog

Author page: https://www.singlestore.com/blog/author/kevin-tran/

**This list is complete.** On 2026-12-13 every page of singlestore.com/blog was scanned: 40 index pages, 794 posts. Exactly 13 credit Kevin, the same 13 as his author page, and each one's `article:author` tag confirms it. If you add articles later, re-check the author page first.

**Use the data file. Don't re-scrape.** [docs/content/singlestore-articles.json](content/singlestore-articles.json) holds, for each article: title, URL, publish date, read time, series, summary (the article's own meta description, to use word for word as the card text), card image, in-article figures, and the sources the article cites.

**Images: link to SingleStore's own copies. Never copy them into this repo.** Kevin decided this on 2026-12-13, to avoid keeping a second copy, and the credit stays with SingleStore.
- `card_image` in the JSON is the full singlestore.com URL of each article's share image (1200×630, with SingleStore branding and the title). Use that URL directly as the thumbnail, and link each card to the article.
- Put a visible credit on the Writing section, for example "Articles and images © SingleStore, published on singlestore.com/blog".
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
- His LinkedIn also mentions customer webinars and CxO roundtables. No public links were found, so add them only if Kevin supplies them.

## What's stale on the site, and what to change

All site content lives in `frontend/src/app/data/data.tsx`, with copy hard-coded in the components.

1. **Hero** (`HeroSection.tsx`). The typing animation says "A Solutions Architect. / A Full-Stack Engineer." The tagline says "Applying the latest AI/ML & cloud technology…". Rewrite both around the real-time AI and analytics positioning. Lead with his current role, as set out under "Current role" above.
2. **Metrics strip** (`achievementData`). It shows `20+ Projects / $4.1M+ ARR / 100% CSAT`, which is out of date.
   - Bug: `parseInt("4.1")` renders **4**, not 4.1 (`AchievementsSection.tsx`). Use `parseFloat`, or keep to whole numbers.
   - Suggested replacements: `$10M+ ARR influenced`, `228% ACV attainment` (or `President's Club`), `25+ enterprise engagements`, `13 published articles`. Pick 3 or 4.
3. **About** (`AboutSection.tsx`). The bio still describes the AWS SA years. Rewrite it from "Who Kevin is now". Keep the closing personal line (reading, running, writing).
4. **Skills** (`skillsData`). The percentage bars look dated, and the list leaves out his current work. Add real-time analytics, SingleStore, Kafka/streaming, vector/RAG and AI agents, and keep AWS/IaC. Consider replacing the bars with plain grouped tags.
5. **Projects** (`projectsData`). Add a new **Writing** section and a **Speaking** section ahead of Projects. Keep the existing projects but move them lower, and consider adding `s2-ktran/kinesis-lambda-singlestore`, `s2-ktran/mysql-rds-singlestore` and `ktptran/ktptran-aws-quick-starts`.
6. **Nav** (`navLinks`). Add Writing and Speaking.
7. **Metadata** (`meta` in data.tsx and `layout.tsx`).
   - The title and description say "AWS Solutions Architect and Full-Stack Engineer". Update both.
   - `robots` sets `nofollow, noarchive, nosnippet, noimageindex`, which hides the site from search previews. Don't change this yourself: it goes on the Needs Kevin list.
   - The OG image `/images/projects/portfolio.png` is missing from `frontend/public/images/projects/`, so link previews are broken. Flag it, and add an image only if Kevin provides one.
8. **Certifications** (`certs`). Keep all six badges, including any that have expired. Kevin decided this on 2026-12-13. The only change allowed here is the typo fix "Data ANalytics" → "Data Analytics" in the alt text.
9. **Resume link** (Google Drive, hard-coded in `HeroSection.tsx`). It's probably outdated. Leave it, and flag it.

Out of scope unless Kevin asks: dependency upgrades (Next 14.1), CDK/infra changes, redesign.

## Needs Kevin (put this checklist in the PR)

Already decided (2026-12-13): the title is *Manager, Solutions Engineering, Americas New Business*, which is the head-of-SE role for that segment. No customers are named, the acquisition is described as "helped a company get acquired", and all certifications stay. Article images link to SingleStore's copies and are credited to SingleStore. Don't ask about these again.

- [ ] **Start date as Manager, SE, Americas New Business**, and whether it gets its own highlights (team size, scope) or a separate row from the Senior SE role.
- [ ] **Vector Capital buyout line** ("helping support SingleStore's growth buyout by Vector Capital"): keep it off the site unless Kevin approves it.
- [ ] **Metrics**: which 3 or 4 headline numbers to show.
- [ ] **New resume PDF** link.
- [ ] **OG/preview image** for link sharing.
- [ ] **Search indexing**: remove `nofollow / nosnippet / noimageindex`?
- [ ] **Headshot**: is `kevin-tran.jpeg` still current?
- [ ] Any webinar recordings or talk links to add to Speaking.

## Known gap in this research

LinkedIn's activity feed requires a login, so only 2 of Kevin's own posts could be read: 17 Nov 2026 (CxO Chicago announcement) and 19 Aug 2026 (sharing his AdTech data-sync piece). Three posts by other accounts about him were also read. LinkedIn native articles (Pulse) came back empty. If Kevin exports his LinkedIn data (Settings → Data privacy → Get a copy of your data → Articles + Shares), use that export as the source for any posts section.
