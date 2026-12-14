import type { MetadataRoute } from "next";
import { site } from "./data/data";

// Allow every crawler, including search and answer engines, so the profile can be found and cited.
// Named agents document intent; each named group carries its own Allow, because a crawler that
// finds a group naming it ignores the "*" group.
const answerEngines = [
	"Googlebot",
	"Bingbot",
	"OAI-SearchBot",
	"ChatGPT-User",
	"GPTBot",
	"PerplexityBot",
	"Perplexity-User",
	"Claude-SearchBot",
	"Claude-User",
	"ClaudeBot",
	"Applebot",
	"Applebot-Extended",
	"Google-Extended",
	"CCBot",
];

export default function robots(): MetadataRoute.Robots {
	return {
		rules: [
			{ userAgent: "*", allow: "/" },
			{ userAgent: answerEngines, allow: "/" },
		],
		sitemap: `${site.url}/sitemap.xml`,
		host: site.url,
	};
}
