> **Status (2026-12-13):** Kevin approved this review. Edits 1–9 apply. Edit 7 (speaking answer) is applied in the preview, and the JSON-LD block below already uses the new wording. Edit 10 ("in H1 FY26") is skipped. Kept in the repo as the build reference for the JSON-LD, robots and canonical work.

# AEO review: portfolio content refresh (pre-build)

Reviewed 2026-12-13. Inputs: the preview template (`canvas/project/Main.dc.html`), the static render (`render/fc-writing-0.html`), `docs/content-refresh-brief.md` (later rounds win), the current `frontend/src/app/` code, and the live site, which I fetched with curl.

## 1. Verdict

**Mostly yes.** The visible copy is in good AEO shape. The name, role, numbers, and location are static text. Each FAQ answer opens with "Kevin Tran" and can be quoted on its own. The numbers are specific, and there's first-hand evidence behind them: 13 dated articles and 4 dated events. Once the robots fixes ship (dropping `nosnippet` above all) and JSON-LD is added, the site can be cited. Three problems remain, and all three are in the build, not the copy:

**Top 3 risks**

1. **Pagination could drop 7 of the 13 articles from the server HTML.** The preview's `renderVals()` *slices* each list to 6 (`articles: slice(v.articles)` / `v.articles.slice(0, PER)`). The static render `fc-writing-0.html` contains only **6** unique singlestore.com article URLs. If the port copies this logic, pages 2–3 of Writing never reach crawlers. That breaks the brief's own rule ("every article link must stay in the server HTML") and hides the "who writes about real-time data for AdTech/EdTech" evidence.
2. **The metadata doesn't match the final copy.** The brief's template and draft strings come from earlier rounds and now contradict the approved page:
   - The draft `<title>` reads "Solutions Engineering *Leader* at SingleStore". The brief itself warns against anything that reads as company-wide.
   - The JSON-LD `description` is an older wording.
   - `alternateName` includes an unsourced "Kevin T. Tran".
   - `knowsAbout` lists the employer.
   - The image path is being overwritten in place.
   - The live site still has these problems: `og:url` and `og:image` point at the apex host, the `og:image` is a 404 (`/images/projects/portfolio.png`), `og:locale` is `en-US` instead of `en_US`, `<title>` ("Kevin Tran | Portfolio") and `og:title` don't match, and LinkedIn appears in two URL forms.
   - The apex host answers with a **302** (temporary) redirect to `www`, not a 301.
3. **Telling him apart from other people named Kevin Tran rests on metadata and off-site profiles.** The minimal-SingleStore rule (correctly) keeps the employer out of the "Who is Kevin Tran?" answer. So the link between this Kevin Tran and SingleStore comes from the hero role line, the leader FAQ, `<title>`, the meta description, JSON-LD `worksFor`, and `sameAs`. Off the site, LinkedIn still says "Senior Solutions Engineer", the author page says "Solutions Engineer", and the CxO Institute page says "Lead Solutions Engineer". Engines cross-check these sources, so the off-site updates in the brief matter as much as anything on the page. One smaller problem: the FAQ answer "…written the published articles listed above" makes no sense when quoted alone, or in FAQPage JSON-LD.

## 2. Consistency audit

Sources: **V** = visible preview copy, **F** = FAQ (visible, mirrored in FAQPage), **J** = JSON-LD template in the brief (line 408+) plus later round notes, **M** = draft `<title>`/description (brief lines 455–457), **L** = live site today (`meta` in data.tsx and layout.tsx).

| Fact | Strings found | Status |
|---|---|---|
| **Name** | V h1: "Hello, I’m Kevin Tran" · F: "Kevin Tran" ×4 · J: "Kevin Tran", alternateName ["Kevin T. Tran", "ktptran"] · L og:image:alt "Opengraph Image", hero alt (old) "hero image" | **Mismatch:** "Kevin T. Tran" is unsourced (the handle suggests a different middle initial). Keep only `"ktptran"` unless Kevin confirms. The h1 greeting is fine (Round 4). Make sure there is a real space after the span. |
| **Job title** | V role line: "Manager, Solutions Engineering · SingleStore" · F: "solutions engineering leader" · J jobTitle: "Manager, Solutions Engineering, Americas New Business" · M title: "Kevin Tran \| Solutions Engineering Leader at SingleStore" · L: "Kevin Tran: Solutions Architect Portfolio" / "Kevin is an AWS Solutions Architect and Full-Stack Engineer…" | **Mismatch:** M's "Solutions Engineering Leader at SingleStore" differs from the role line and can read as company-wide. Use the role line's wording in `<title>` (edit 2). L is stale and is replaced. J is correct, since the full formal title belongs in machine-readable data. |
| **Segment / team** | V hero: "team of 8 Solutions Engineers for the Americas new business motion" · F: "team of 8 solutions engineers for SingleStore’s Americas new business" · J jobTitle: "Americas New Business" · J description: "leads Solutions Engineering for Americas New Business" | Capitalization varies three ways (Kevin approved the hero capitals). Engines normalize case, so this is low risk. Bring J `description` into line with the visible wording (edit 3). "Team of 8" appears in V and F but in no metadata; add it to the description. |
| **Employer** | V: hero role line, the "AWS · SingleStore" ARR subline, and the leader FAQ only · J worksFor SingleStore · M title and description: SingleStore | Consistent and inside the rules. Drop "SingleStore" from J `knowsAbout`; `worksFor` carries it. |
| **Location** | F: "Seattle-based" · footer: "Seattle, WA" · J: the template has no `homeLocation`. Round notes add "Seattle, WA", US. | **Gap:** add `homeLocation` with a PostalAddress (final block below). Optionally add "based in Seattle" to the meta description. |
| **$14M+ ARR** | V stat: "$14M+" "ARR influenced" / "AWS · SingleStore" · F: "influenced $14M+ in ARR" · Brief, older notes: "$14M+ ARR impacted across AWS and SingleStore", stat label "ARR impacted" · Draft copy: "$10M+ ARR impacted", "more than $10M in ARR" · L: "$4.1M+ ARR Generated" (and no number in the HTML) | V and F agree on **"influenced"**. The brief's "impacted" and "$10M" strings are stale. Make sure no metadata, llms.txt, or PR text uses "impacted" or "$10M". *Fact check for Kevin:* the $4.1M came from pre-SingleStore work, which includes ktptran LLC as well as AWS. The subline "AWS · SingleStore" credits it all to AWS. |
| **228% ACV** | V: "228%" "ACV attainment" / "President’s Club H1 FY26" · F: "reached 228% ACV attainment." (no period stated) | Consistent. Minor: when the FAQ answer is quoted alone, 228% has no time frame (optional edit 10). |
| **25+ engagements** | V: "25+" "Enterprise engagements & POCs" / "100% CSAT score" · F: not mentioned | No mismatch. The number lives only in the stats strip, which is in the server HTML. |
| **Team of 8** | V hero and F leader answer | Consistent. |
| **Positioning** | V hero: "turning real-time data and AI into revenue" · About: "put real-time analytics and AI into production" · F: "adopt real-time solutions for analytics and AI" · J/M: "helping enterprises turn real-time data and AI into revenue" | Close enough. Reuse the hero phrase in the meta description and JSON-LD so one phrase repeats everywhere. |
| **Headshot alt** | Brief req 7: "Kevin Tran, solutions engineering leader at SingleStore" · Round 5 and the preview: "Kevin Tran" | The preview wins ("Kevin Tran"), which also respects the minimal-employer rule. |
| **Host** | L `meta.URL` "https://ktptran.xyz"; og:url and og:image use the apex. The apex returns **302** to www. J uses www. | **Mismatch:** use www everywhere and ask Amplify for a 301 (edit 4). |
| **LinkedIn URL** | V hero, footer, and current HeroSection: "https://linkedin.com/in/ktptran" · J sameAs and L authors: "https://www.linkedin.com/in/ktptran/" | **Mismatch:** use one form everywhere (`https://www.linkedin.com/in/ktptran/`). This is a code-only change. |
| **Image** | J: "/images/kevin-tran.jpeg". The brief says to copy the new 400×400 photo over the same path. L og:image: "/images/projects/portfolio.png" (404) | **Risk:** same-path overwrite keeps stale CDN and crawler caches. Use a new filename, and give `og:image` a real file (edit 5). |
| **Last updated** | Footer: "Last updated December 2026" · J dateModified: "<build date>" · sitemap: "build date" | Drive all three from one content date in data.tsx (edit 8). |

## 3. JSON-LD review

**ProfilePage.** Google requires `mainEntity` (Person). It recommends `dateCreated` and `dateModified`, where `dateModified` should reflect *human* edits. On the Person, `name` is required; `alternateName`, `identifier`, `image`, `description`, and `sameAs` are recommended. The page qualifies: it's an "About Me" page whose primary focus is one person tied to the site ([Google, ProfilePage](https://developers.google.com/search/docs/appearance/structured-data/profile-page)). So:
- Set `dateModified` from a content constant, not `new Date()` at build time. Otherwise every unrelated deploy claims the profile changed.
- Use an `@graph` with stable `@id`s (`#website`, `#profilepage`, `#kevin-tran`, `#faq`), so the Person is defined once and referenced everywhere.

**FAQPage.** Google's FAQ rich result is gone. It stopped showing on May 7, 2026, and the docs were removed on June 15, 2026 ([Google, FAQPage](https://developers.google.com/search/docs/appearance/structured-data/faqpage)). The brief's line "limited to government and health sites" is out of date. The markup still costs nothing, and other parsers can read it. It must mirror the visible text exactly, curly apostrophes included. I checked the 4 Q&As against the preview, and the block below is character-exact. The two-paragraph results answer is joined with one space.

**Property notes**
- **sameAs:**
  - Add: LinkedIn (www form), GitHub `ktptran`, GitHub `s2-ktran`, the SingleStore author page, and the CxO Institute speaker page (`https://cxo-institute.com/community/speakers/210`). The speaker page is a third-party profile that independently identifies him.
  - **Credly:** the site has only per-badge URLs. Those identify a credential, not the person, so they go in `hasCredential[].url`. Add a Credly *profile* URL (`credly.com/users/…`) to `sameAs` only if Kevin has a public one.
- **knowsAbout:** limit it to topics the page or articles back up. Drop "SingleStore" (the employer belongs in `worksFor`) and "Retrieval-augmented generation" (no visible support). Add "Data modernization" (CTA), "Agentic AI" (article), and "Identity resolution" (articles).
- **alumniOf:** University of Washington and Edmonds College, both sourced in the brief. Amazon Web Services fits as `alumniOf` Organization (the schema.org range allows Organization), and it backs the "former AWS Solutions Architect" FAQ line.
- **hasCredential:**
  - Use 6 `EducationalOccupationalCredential` entries, each with `recognizedBy` AWS and `url` set to its Credly badge.
  - Leave out `validFrom` and `validUntil`, because some have expired and Kevin keeps them on purpose.
  - Mark TechU as `credentialCategory: "badge"`, not "certification" (the brief says it isn't one).
- **image:**
  - Use an `ImageObject` with width and height.
  - Point it at a **new filename** (for example `/images/kevin-tran-2026.jpg`), so caches and crawlers pick up the new headshot.
  - 400×400 meets the minimums. A 600px+ source would be better, as the brief already notes.
- **email:** omit it. The owner's rule is that the email is never shown as plain text, and JSON-LD would put it in plain text in the source.
- **dateModified:** use a full ISO 8601 date-time with offset, from the same constant as the footer and sitemap.

**Final recommended block** (rendered once from `page.tsx`, typed with `schema-dts`):

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": "https://www.ktptran.xyz/#website",
      "url": "https://www.ktptran.xyz/",
      "name": "Kevin Tran",
      "inLanguage": "en-US",
      "publisher": { "@id": "https://www.ktptran.xyz/#kevin-tran" }
    },
    {
      "@type": "ProfilePage",
      "@id": "https://www.ktptran.xyz/#profilepage",
      "url": "https://www.ktptran.xyz/",
      "name": "Kevin Tran | Manager, Solutions Engineering at SingleStore",
      "inLanguage": "en-US",
      "isPartOf": { "@id": "https://www.ktptran.xyz/#website" },
      "dateModified": "2026-12-13T00:00:00-08:00",
      "mainEntity": { "@id": "https://www.ktptran.xyz/#kevin-tran" }
    },
    {
      "@type": "Person",
      "@id": "https://www.ktptran.xyz/#kevin-tran",
      "name": "Kevin Tran",
      "alternateName": "ktptran",
      "jobTitle": "Manager, Solutions Engineering, Americas New Business",
      "description": "Kevin Tran is Manager, Solutions Engineering at SingleStore, based in Seattle. He leads a team of 8 solutions engineers for Americas new business, turning real-time data and AI into revenue.",
      "url": "https://www.ktptran.xyz/",
      "image": {
        "@type": "ImageObject",
        "url": "https://www.ktptran.xyz/images/kevin-tran-2026.jpg",
        "width": 400,
        "height": 400,
        "caption": "Kevin Tran"
      },
      "worksFor": { "@type": "Organization", "name": "SingleStore", "url": "https://www.singlestore.com/" },
      "homeLocation": {
        "@type": "Place",
        "name": "Seattle, WA",
        "address": { "@type": "PostalAddress", "addressLocality": "Seattle", "addressRegion": "WA", "addressCountry": "US" }
      },
      "alumniOf": [
        { "@type": "CollegeOrUniversity", "name": "University of Washington" },
        { "@type": "CollegeOrUniversity", "name": "Edmonds College" },
        { "@type": "Organization", "name": "Amazon Web Services", "url": "https://aws.amazon.com/" }
      ],
      "knowsAbout": [
        "Real-time analytics",
        "Real-time AI",
        "Agentic AI",
        "Solutions engineering",
        "Data architecture",
        "Data modernization",
        "Identity resolution",
        "Apache Kafka",
        "Amazon Web Services",
        "Infrastructure as code",
        "AdTech data platforms",
        "EdTech data platforms",
        "SalesTech and RevOps analytics"
      ],
      "hasCredential": [
        { "@type": "EducationalOccupationalCredential", "name": "AWS Certified Solutions Architect – Professional", "credentialCategory": "certification", "recognizedBy": { "@type": "Organization", "name": "Amazon Web Services" }, "url": "https://www.credly.com/badges/fa538213-b665-4635-945d-6c5648895305" },
        { "@type": "EducationalOccupationalCredential", "name": "AWS Certified Machine Learning – Specialty", "credentialCategory": "certification", "recognizedBy": { "@type": "Organization", "name": "Amazon Web Services" }, "url": "https://www.credly.com/badges/e2681ad2-0dd4-41ff-bae5-d776cedbdc18" },
        { "@type": "EducationalOccupationalCredential", "name": "AWS Certified Data Analytics – Specialty", "credentialCategory": "certification", "recognizedBy": { "@type": "Organization", "name": "Amazon Web Services" }, "url": "https://www.credly.com/badges/6a1765c4-c906-4d1f-b625-72b1e78b9c35" },
        { "@type": "EducationalOccupationalCredential", "name": "AWS Certified Developer – Associate", "credentialCategory": "certification", "recognizedBy": { "@type": "Organization", "name": "Amazon Web Services" }, "url": "https://www.credly.com/badges/f40429e4-17ad-4ca5-9808-222380272da9" },
        { "@type": "EducationalOccupationalCredential", "name": "AWS Certified SysOps Administrator – Associate", "credentialCategory": "certification", "recognizedBy": { "@type": "Organization", "name": "Amazon Web Services" }, "url": "https://www.credly.com/badges/1e5116bc-3ef4-475c-9a1f-714f0125df0a" },
        { "@type": "EducationalOccupationalCredential", "name": "AWS TechU Graduate", "credentialCategory": "badge", "recognizedBy": { "@type": "Organization", "name": "Amazon Web Services" }, "url": "https://www.credly.com/badges/a1b4a848-8391-477a-8705-8c341a52bf4d" }
      ],
      "sameAs": [
        "https://www.linkedin.com/in/ktptran/",
        "https://github.com/ktptran",
        "https://github.com/s2-ktran",
        "https://www.singlestore.com/blog/author/kevin-tran/",
        "https://cxo-institute.com/community/speakers/210"
      ]
    },
    {
      "@type": "FAQPage",
      "@id": "https://www.ktptran.xyz/#faq",
      "url": "https://www.ktptran.xyz/#faq",
      "isPartOf": { "@id": "https://www.ktptran.xyz/#website" },
      "about": { "@id": "https://www.ktptran.xyz/#kevin-tran" },
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Who is Kevin Tran?",
          "acceptedAnswer": { "@type": "Answer", "text": "Kevin Tran is a Seattle-based solutions engineering leader and former AWS Solutions Architect who helps enterprises adopt real-time solutions for analytics and AI." }
        },
        {
          "@type": "Question",
          "name": "What results has Kevin Tran delivered?",
          "acceptedAnswer": { "@type": "Answer", "text": "As a technical advisor, Kevin Tran has influenced $14M+ in ARR and reached 228% ACV attainment. He guided a MarTech platform’s migration off legacy systems that cut its costs by $2M+ a year, helped a SalesTech platform lift its end users’ revenue by about 15%, and architected the real-time attribution pipelines for an AdTech company, which eventually led to its acquisition." }
        },
        {
          "@type": "Question",
          "name": "What has Kevin Tran built as a leader?",
          "acceptedAnswer": { "@type": "Answer", "text": "Kevin Tran leads a team of 8 solutions engineers for SingleStore’s Americas new business. Before that he led a GTMTech pod for AdTech, SalesTech, and MarTech, onboarded new solutions engineers, and built a certification program for future SE and FDE hires." }
        },
        {
          "@type": "Question",
          "name": "What does Kevin Tran speak about?",
          "acceptedAnswer": { "@type": "Answer", "text": "Kevin Tran speaks about real-time data infrastructure for AI across different tech verticals. He’s spoken at executive boardrooms and dinners, and written 13 published articles on the topic." }
        }
      ]
    }
  ]
}
```

Build notes:
- Generate the FAQ `text` from the same `faqData` array the component renders, so the two can't drift.
- If edit 7 or 10 is approved, it changes both automatically.
- Escape `<` when serializing, using `JSON.stringify(...).replace(/</g, '\\u003c')`.
- The `name`/`description`/`image` values must equal the `<title>`, meta description, and OG image from edits 2, 3, and 5.

## 4. Crawl and indexing

**Live state (curl, 2026-12-13).** `<meta name="robots" content="index, nofollow, noarchive, nosnippet, noimageindex, nocache">`. `/robots.txt`, `/sitemap.xml`, and `/llms.txt` all return 404. `https://ktptran.xyz/` returns **302** to `https://www.ktptran.xyz/`, and `http://ktptran.xyz/` returns 301 to `https://ktptran.xyz/`. There's no canonical link and no X-Robots-Tag header.

**Robots meta.** The plan is right. Google AI features require a page to be "eligible to be shown in Google Search with a snippet" ([Google AI optimization guide](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)). Put `max-snippet: -1` and `max-image-preview: large` on the **generic** `robots` too, not only in `googleBot`, because Bing reads the generic tag and Bing powers Copilot. Next metadata:
```ts
robots: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large', 'max-video-preview': -1,
  googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large' } }
```

**robots.txt (`app/robots.ts`).**
- `User-agent: *` / `Allow: /` plus `Sitemap: https://www.ktptran.xyz/sitemap.xml` already allows every crawler.
- Explicit groups are optional and only document intent. **Caveat:** a crawler that finds a group naming it ignores the `*` group, so every named group must carry its own `Allow: /`.
- If he lists them, cover these:
  - **Search/answer:** Googlebot, Bingbot, OAI-SearchBot, ChatGPT-User, PerplexityBot, Perplexity-User, Claude-SearchBot, Claude-User, Applebot.
  - **Training:** GPTBot, ClaudeBot, Google-Extended, Applebot-Extended, CCBot.
- Behaviors that matter for the open "training crawlers" item:
  - OAI-SearchBot controls ChatGPT search inclusion. GPTBot is training only. ChatGPT-User is user-initiated, and "robots.txt rules may not apply" ([OpenAI](https://developers.openai.com/api/docs/bots)).
  - PerplexityBot is search only, and Perplexity-User "generally ignores robots.txt" ([Perplexity](https://docs.perplexity.ai/guides/bots)).
  - Anthropic: ClaudeBot is training, Claude-SearchBot is search indexing, and Claude-User is user fetches. All three honor robots.txt ([Anthropic support](https://support.claude.com/en/articles/8896518), [Search Engine Journal](https://www.searchenginejournal.com/anthropic-claude-bots-robots-txt-ai-decisions/568253/)).
  - Applebot-Extended is a training-only control, and blocking it doesn't remove a page from Siri or Spotlight results ([Apple](https://support.apple.com/en-us/119829)).
  - Google-Extended is a control token, not a crawler ([Google crawlers](https://developers.google.com/search/docs/crawling-indexing/google-common-crawlers)).
  - **Recommendation:** keep the training tokens allowed. The goal is for models to *know* who he is, and the brief lacks Applebot-Extended, so add it to the list.

**Sitemap (`app/sitemap.ts`).**
- One URL: `https://www.ktptran.xyz/`.
- Set `lastModified` from the content-date constant (edit 8), not the build time. Bing in particular trusts an accurate `lastmod`.
- Submit it in Search Console and Bing Webmaster Tools; this is already on the off-site list.

**Canonical.**
- Set `meta.URL = "https://www.ktptran.xyz"` and `metadataBase` to it, and set `alternates: { canonical: "/" }`.
- `og:url` becomes www.
- In the Amplify console (Kevin's job; no CLI), change the apex → www redirect from 302 to **301**, so link equity and engine identity settle on www.

**llms.txt: No, not in this PR.** Google says Search "doesn't use" such files ([Google AI optimization guide](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)), and no major answer engine documents using it. The page is one URL with all of its text in the server HTML, so llms.txt adds almost nothing, while a second hand-kept fact sheet is exactly the drift risk section 2 warns about. If Kevin wants it later, generate it from `data.tsx` with a route (`app/llms.txt/route.ts`) rather than a static file in `public/`.

**Work items in the server HTML: not confirmed. This needs a code change, not just a check.**
- The preview passes sliced arrays to `sc-for`. The active tab gets `slice(page)` and inactive tabs get `slice(0, 6)`, and the static render holds only 6 article URLs.
- In the Next port, render **all 13 articles, 4 events, and 4 projects** on the server. Control the page only with a class or the `hidden` attribute on the off-page cards (`data-page={Math.floor(i/6)}`). To reserve height, keep the "first page reserves the space" CSS trick, but hide cards rather than omit them.
- Inactive panels with `visibility:hidden` and `aria-hidden` are fine for indexing; they are still in the DOM.
- Note that today's `page.tsx` is `"use client"` at the root. Client components still render their initial HTML on the server. The danger is only `dynamic(..., { ssr: false })` and state-sliced lists.
- Add the CI raw-HTML grep for the **13th (oldest) article** title, "MySQL RDS Data Integration Into SingleStore", not only one title, so this can't regress.

## 5. Fine-tuning edits, ranked by impact (10)

| # | Edit (current → proposed) | Touches |
|---|---|---|
| 1 | **Pagination keeps every card in the HTML.** Current preview: `articles: tab === 'writing' ? slice(v.articles) : v.articles.slice(0, PER)` → proposed: render all `articlesData` (and talks and projects) and add `hidden`/`.off-page` to cards where `Math.floor(i/6) !== page`. Add a CI grep for "MySQL RDS Data Integration Into SingleStore" in `curl` output. | Code only |
| 2 | **Title, og:title, and twitter:title as one string.** Live `<title>Kevin Tran \| Portfolio` and og:title "Kevin Tran: Solutions Architect Portfolio"; brief draft "Kevin Tran \| Solutions Engineering Leader at SingleStore" → **"Kevin Tran \| Manager, Solutions Engineering at SingleStore"** (57 characters), used for `title`, `openGraph.title`, `twitter.title`, and ProfilePage `name`. Set `siteName` to "Kevin Tran". | Metadata only |
| 3 | **Meta, OG, and Twitter description plus Person.description, one string.** Live "Kevin is an AWS Solutions Architect and Full-Stack Engineer. Learn more about his skills…"; brief draft "Kevin Tran leads Solutions Engineering for Americas New Business at SingleStore, helping enterprises turn real-time data and AI into revenue." → **"Kevin Tran is Manager, Solutions Engineering at SingleStore, based in Seattle. He leads a team of 8 solutions engineers for Americas new business, turning real-time data and AI into revenue."** It reuses the hero's phrase and the FAQ's wording. | Metadata only |
| 4 | **One host.** `URL: "https://ktptran.xyz"` → `"https://www.ktptran.xyz"`; add `alternates.canonical: "/"`; og:url becomes www; Amplify apex redirect **302 → 301** (Kevin, in the console). Normalize every LinkedIn href from `https://linkedin.com/in/ktptran` → `https://www.linkedin.com/in/ktptran/`. | Metadata, link hrefs (no visible text) |
| 5 | **Working share image and headshot path.** `ogImage: "/images/projects/portfolio.png"` (404) and `alt: "Opengraph Image"` → until Kevin supplies a 1200×630 card, use the headshot `/images/kevin-tran-2026.jpg` (400×400) with `twitter.card: "summary"` and alt `"Kevin Tran"`. Fix `og:locale "en-US"` → `"en_US"`. Save the new photo under the new filename instead of overwriting `kevin-tran.jpeg`. | Metadata, asset |
| 6 | **Ship the JSON-LD from section 3.** Starting from the brief's template, make these changes: `alternateName ["Kevin T. Tran","ktptran"]` → `"ktptran"`; remove "SingleStore" and "Retrieval-augmented generation" from `knowsAbout`; add `homeLocation`, `hasCredential` ×6, the CxO Institute page to `sameAs`, and `@graph`/`@id` links; no `email`. Generate the FAQPage from `faqData`. | Metadata only |
| 7 | **Make the speaking answer stand on its own.** "…He’s spoken at executive boardrooms and dinners, and written the published articles listed above." → "…He’s spoken at executive boardrooms and dinners, and written 13 published articles on the topic." The current text means nothing when quoted alone or in JSON-LD, and the count is a citable fact. | **Visible copy: needs owner approval** |
| 8 | **One content date.** Hard-coded footer "Last updated December 2026", JSON-LD `dateModified: <build date>`, sitemap `lastModified: build date` → a single `contentUpdated = "2026-12-13"` in data.tsx that drives all three (the footer keeps showing "December 2026"). Also wrap every card date in `<time dateTime="2026-08-17">Aug 2026</time>`, using the exact dates from `singlestore-articles.json`. | Code only (visible text unchanged) |
| 9 | **Robots.** Brief: snippet directives only under `googleBot` → also put `'max-snippet': -1, 'max-image-preview': 'large'` on the generic `robots` (Bing/Copilot). In `robots.ts`, use `*` allow + sitemap; if bots are named, each group carries `Allow: /`, and add Applebot, Applebot-Extended, and Perplexity-User to the brief's list. | Metadata only |
| 10 | **Put a date on 228% when the FAQ is quoted alone.** "As a technical advisor, Kevin Tran has influenced $14M+ in ARR and reached 228% ACV attainment." → "…and reached 228% ACV attainment in H1 FY26." This is optional; Kevin removed President’s Club here on purpose, and this adds only the time frame. | **Visible copy: needs owner approval** |

Not recommended: putting the employer into "Who is Kevin Tran?" (hard rule), an llms.txt in this PR, or `email` in JSON-LD.

Research note: Firecrawl search hit its daily limit, so I checked sources with WebFetch and WebSearch instead. All the links above are the pages read.
