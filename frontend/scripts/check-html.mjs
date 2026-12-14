// AEO guard: the server HTML must carry the facts answer engines cite, every Work item,
// and valid JSON-LD, so a future change can't silently hide them behind client-side rendering.
// Usage: node scripts/check-html.mjs [baseUrl]   (default http://localhost:3000)
const base = process.argv[2] ?? "http://localhost:3000";

const required = [
	"Kevin Tran",
	"Manager, Solutions Engineering · SingleStore",
	"$14M+",
	"228%",
	"Seattle, WA",
	"Feeding fresh context to the models that spend the money",
	// The oldest article sits on the last Writing page, so it proves pagination keeps all cards in the HTML.
	"MySQL RDS Data Integration Into SingleStore",
	"AI in media: making every frame, ad, and interaction smarter",
	"Appointment scheduling study",
	"What does Kevin Tran speak about?",
];

const failures = [];
const res = await fetch(`${base}/`);
if (!res.ok) failures.push(`GET / returned ${res.status}`);
const html = (await res.text()).replace(/&amp;/g, "&").replace(/&#x27;|&#39;/g, "'");

for (const s of required) if (!html.includes(s)) failures.push(`missing text: ${s}`);
if (/nosnippet|noindex/i.test(html)) failures.push("robots meta blocks snippets or indexing");
if (!html.includes('rel="canonical" href="https://www.ktptran.xyz/"')) failures.push("missing www canonical");

const ld = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
if (!ld) failures.push("missing JSON-LD");
else {
	try {
		const graph = JSON.parse(ld[1])["@graph"];
		const types = graph.map((n) => n["@type"]).join(",");
		if (types !== "WebSite,ProfilePage,Person,FAQPage") failures.push(`unexpected JSON-LD types: ${types}`);
		const faq = graph.find((n) => n["@type"] === "FAQPage");
		for (const q of faq.mainEntity) {
			if (!html.includes(q.name)) failures.push(`FAQ question not visible: ${q.name}`);
			const first = q.acceptedAnswer.text.slice(0, 60);
			if (!html.includes(first)) failures.push(`FAQ answer not visible: ${first}`);
		}
	} catch (e) {
		failures.push(`JSON-LD does not parse: ${e.message}`);
	}
}

for (const path of ["/robots.txt", "/sitemap.xml"]) {
	const r = await fetch(`${base}${path}`);
	if (!r.ok) failures.push(`GET ${path} returned ${r.status}`);
}

if (failures.length) {
	console.error(`HTML check failed:\n- ${failures.join("\n- ")}`);
	process.exit(1);
}
console.log(`HTML check passed (${required.length} strings, JSON-LD, robots.txt, sitemap.xml).`);
