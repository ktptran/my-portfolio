import type { MetadataRoute } from "next";
import { CONTENT_DATE, site } from "./data/data";

export default function sitemap(): MetadataRoute.Sitemap {
	return [
		{
			url: `${site.url}/`,
			lastModified: new Date(CONTENT_DATE),
			changeFrequency: "monthly",
			priority: 1,
		},
	];
}
