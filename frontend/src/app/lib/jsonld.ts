import type { Graph } from "schema-dts";
import { CONTENT_DATE, credentials, faq, site } from "../data/data";

// Built from the same data the page renders, so the FAQPage always mirrors the visible Q&As.
// Spec: docs/aeo-review.md (final recommended block).

const base = `${site.url}/`;
const id = (frag: string) => `${base}#${frag}`;
const aws = { "@type": "Organization", name: "Amazon Web Services" } as const;

export function buildJsonLd(): Graph {
	return {
		"@context": "https://schema.org",
		"@graph": [
			{
				"@type": "WebSite",
				"@id": id("website"),
				url: base,
				name: site.name,
				inLanguage: "en-US",
				publisher: { "@id": id("kevin-tran") },
			},
			{
				"@type": "ProfilePage",
				"@id": id("profilepage"),
				url: base,
				name: site.title,
				inLanguage: "en-US",
				isPartOf: { "@id": id("website") },
				dateModified: CONTENT_DATE,
				mainEntity: { "@id": id("kevin-tran") },
			},
			{
				"@type": "Person",
				"@id": id("kevin-tran"),
				name: site.name,
				alternateName: "ktptran",
				jobTitle: "Manager, Solutions Engineering, Americas New Business",
				description: site.description,
				url: base,
				image: {
					"@type": "ImageObject",
					url: `${site.url}${site.headshot.src}`,
					width: `${site.headshot.width}`,
					height: `${site.headshot.height}`,
					caption: site.headshot.alt,
				},
				worksFor: {
					"@type": "Organization",
					name: "SingleStore",
					url: "https://www.singlestore.com/",
				},
				homeLocation: {
					"@type": "Place",
					name: site.location,
					address: {
						"@type": "PostalAddress",
						addressLocality: "Seattle",
						addressRegion: "WA",
						addressCountry: "US",
					},
				},
				alumniOf: [
					{ "@type": "CollegeOrUniversity", name: "University of Washington" },
					{ "@type": "CollegeOrUniversity", name: "Edmonds College" },
					{ "@type": "Organization", name: "Amazon Web Services", url: "https://aws.amazon.com/" },
				],
				knowsAbout: [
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
					"SalesTech and RevOps analytics",
				],
				hasCredential: credentials.map((c) => ({
					"@type": "EducationalOccupationalCredential" as const,
					name: c.name,
					credentialCategory: c.category,
					recognizedBy: aws,
					url: c.href,
				})),
				sameAs: [
					site.linkedin,
					site.github,
					"https://github.com/s2-ktran",
					"https://www.singlestore.com/blog/author/kevin-tran/",
					"https://cxo-institute.com/community/speakers/210",
				],
			},
			{
				"@type": "FAQPage",
				"@id": id("faq"),
				url: id("faq"),
				isPartOf: { "@id": id("website") },
				about: { "@id": id("kevin-tran") },
				mainEntity: faq.items.map((item) => ({
					"@type": "Question" as const,
					name: item.question,
					acceptedAnswer: { "@type": "Answer" as const, text: item.answer.join(" ") },
				})),
			},
		],
	};
}

/** JSON for a <script type="application/ld+json">, with "<" escaped so it can't close the tag. */
export function jsonLdString(): string {
	return JSON.stringify(buildJsonLd()).replace(/</g, "\\u003c");
}
