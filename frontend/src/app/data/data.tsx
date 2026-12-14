// All site content lives here, so content updates are data-only edits.
// Visible copy rules: no customer names, serial commas, curly apostrophes,
// and SingleStore named in visible copy only in the hero and the approved exceptions.

export type Link = { label: string; href: string };

export type Stat = { value: string; label: string; detail: string };

export type Proof = { title: string; body: string };

export type Credential = {
	name: string;
	href: string;
	image: string;
	category: "certification" | "badge";
};

export type Article = {
	title: string;
	topic: string;
	/** ISO date the article was published. */
	published: string;
	url: string;
	/** SingleStore's own card image, linked and never copied. */
	image: string;
};

export type Talk = {
	title: string;
	where: string;
	/** ISO month of the event. */
	date: string;
	url: string;
	image: string;
};

export type Project = {
	title: string;
	description: string;
	tags: string;
	url: string;
	image: string;
};

export type FaqItem = { question: string; answer: string[] };

/** The one content date: drives the footer, JSON-LD dateModified, and the sitemap. */
export const CONTENT_DATE = "2026-12-13T00:00:00-08:00";

export const site = {
	url: "https://www.ktptran.xyz",
	name: "Kevin Tran",
	title: "Kevin Tran | Manager, Solutions Engineering at SingleStore",
	description:
		"Kevin Tran is Manager, Solutions Engineering at SingleStore, based in Seattle. He leads a team of 8 solutions engineers for Americas new business, turning real-time data and AI into revenue.",
	headshot: {
		src: "/images/kevin-tran-2026.jpg",
		width: 400,
		height: 400,
		alt: "Kevin Tran",
	},
	logo: "/images/logo.png",
	location: "Seattle, WA",
	email: "kevintptran@gmail.com",
	linkedin: "https://www.linkedin.com/in/ktptran/",
	github: "https://github.com/ktptran",
	resume:
		"https://drive.google.com/file/d/1XzgJx714Ii6ws-FiInxLLtdmxDXMWtTX/view?usp=drive_link",
};

export const hero = {
	greeting: "Hello, I’m",
	name: "Kevin Tran",
	role: "Manager, Solutions Engineering · SingleStore",
	tagline:
		"I lead a team of 8 Solutions Engineers for the Americas new business motion, turning real-time data and AI into revenue.",
};

export const stats: Stat[] = [
	{ value: "$14M+", label: "ARR influenced", detail: "AWS · SingleStore" },
	{ value: "228%", label: "ACV attainment", detail: "President’s Club H1 FY26" },
	{
		value: "25+",
		label: "Enterprise engagements & POCs",
		detail: "100% CSAT score",
	},
];

export const about = {
	lead: "I help enterprises put real-time analytics and AI into production, from executive discovery through proof of concept to adoption. I build with AI every day, from prototype ideation to agentic development.",
	proof: [
		{
			title: "Proof over slides",
			body: "A migration off legacy systems that saves one platform $2M+ a year.",
		},
		{
			title: "Business value first",
			body: "Architected the real-time pipelines behind an AdTech company’s acquisition.",
		},
		{
			title: "Teams that scale",
			body: "Playbooks, repeatable POC flywheels, and an SE certification program.",
		},
	] satisfies Proof[],
	credentialsSummary:
		"Professional, Specialty, Associate, and TechU · verified on Credly",
};

// Ordered by level: Professional, Specialties, Associates, then TechU.
export const credentials: Credential[] = [
	{
		name: "AWS Certified Solutions Architect – Professional",
		href: "https://www.credly.com/badges/fa538213-b665-4635-945d-6c5648895305",
		image: "/images/certs/sa-professional.png",
		category: "certification",
	},
	{
		name: "AWS Certified Machine Learning – Specialty",
		href: "https://www.credly.com/badges/e2681ad2-0dd4-41ff-bae5-d776cedbdc18",
		image: "/images/certs/ml-specialty.png",
		category: "certification",
	},
	{
		name: "AWS Certified Data Analytics – Specialty",
		href: "https://www.credly.com/badges/6a1765c4-c906-4d1f-b625-72b1e78b9c35",
		image: "/images/certs/data-specialty.png",
		category: "certification",
	},
	{
		name: "AWS Certified Developer – Associate",
		href: "https://www.credly.com/badges/f40429e4-17ad-4ca5-9808-222380272da9",
		image: "/images/certs/dev-associate.png",
		category: "certification",
	},
	{
		name: "AWS Certified SysOps Administrator – Associate",
		href: "https://www.credly.com/badges/1e5116bc-3ef4-475c-9a1f-714f0125df0a",
		image: "/images/certs/sysops-associate.png",
		category: "certification",
	},
	{
		name: "AWS TechU Graduate",
		href: "https://www.credly.com/badges/a1b4a848-8391-477a-8705-8c341a52bf4d",
		image: "/images/certs/techu-grad.png",
		category: "badge",
	},
];

const blog = "https://www.singlestore.com/blog/";
const img = "https://www.singlestore.com/assets/img/";

// Newest first.
export const articles: Article[] = [
	{
		title: "Feeding fresh context to the models that spend the money",
		topic: "AdTech",
		published: "2026-08-17",
		url: `${blog}fresh-context-ad-models/`,
		image: `${img}3000b28b68a6d137d1fbfd23f5737b9b8a4059c2-1200x630.webp`,
	},
	{
		title: "Graph database or distributed SQL for identity resolution?",
		topic: "AdTech",
		published: "2026-08-14",
		url: `${blog}graph-vs-distributed-identity/`,
		image: `${img}bfdfdaa00c2247a7a18cd369a054db4233c860fb-1200x630.webp`,
	},
	{
		title: "Serving advertiser dashboards to thousands of partners at once",
		topic: "AdTech",
		published: "2026-08-14",
		url: `${blog}advertiser-dashboard-concurrency/`,
		image: `${img}10fa2711fc1546e542dc6dd1b095eac387b87358-1200x630.webp`,
	},
	{
		title: "Resolving identity across a billion devices without a nightly batch",
		topic: "AdTech",
		published: "2026-08-03",
		url: `${blog}identity-resolution-without-nightly-batch/`,
		image: `${img}d122b56f82053d2835205604d61380e64a8c3fbd-1200x630.webp`,
	},
	{
		title: "How fresh is ad data by the time anyone can query it?",
		topic: "AdTech",
		published: "2026-07-20",
		url: `${blog}ad-data-freshness/`,
		image: `${img}23072391197554b20fcbd294f3214693a4aa0c57-2400x1260.webp`,
	},
	{
		title: "Why ad platforms end up running six databases to answer one question",
		topic: "AdTech",
		published: "2026-07-09",
		url: `${blog}adtech-serving-layer-sprawl/`,
		image: `${img}e894484eabdf5c69358c047aaf5a0b1bc50bb423-2400x1260.webp`,
	},
	{
		title: "Why Real-Time EdTech Needs Security Built In, Not Bolted On",
		topic: "EdTech",
		published: "2026-05-28",
		url: `${blog}edtech-data-security-student-privacy-rbac-ferpa-compliance/`,
		image: `${img}2765400a4d09dfdbcdeb839586e1d6551a04157c-2400x1260.webp`,
	},
	{
		title: "4 AI Use Cases Exposing Your Learning Platform’s Data Gap",
		topic: "EdTech",
		published: "2026-05-21",
		url: `${blog}4-ai-use-cases-exposing-your-learning-platform-s-data-gap/`,
		image: `${img}b2328e382fdca2be79c3b9ed3c49ec2df0b570a1-2400x1260.webp`,
	},
	{
		title:
			"Going Digital Wasn’t Enough: The Feedback Loop Most EdTech Platforms Never Fixed",
		topic: "EdTech",
		published: "2026-04-20",
		url: `${blog}edtech-real-time-adaptive-learning-vs-batch/`,
		image: `${img}86ed5597e48ab8d9e20f316fa74f1d3fa385c0aa-2400x1260.webp`,
	},
	{
		title:
			"Why Real-Time Analytics Is the Next Battleground for Revenue Operations Platforms",
		topic: "RevOps",
		published: "2026-04-07",
		url: `${blog}why-real-time-analytics-is-the-next-battleground-for-revenue-operations-platforms/`,
		image: `${img}0774150538dbc7e4a1fd881c43e167456c4f0b4d-2400x1260.webp`,
	},
	{
		title:
			"Driving Smarter Revenue with Agentic AI: 5 Lessons from Early Adopters",
		topic: "Agentic AI",
		published: "2026-03-25",
		url: `${blog}driving-smarter-revenue-with-agentic-ai-5-lessons-from-early-adopters/`,
		image: `${img}2f766d56a37d8c8ece54e08db37bf7e6d7a81c11-2400x1260.webp`,
	},
	{
		title: "Why Data Speed Sets SalesTech Companies Apart",
		topic: "SalesTech",
		published: "2026-01-21",
		url: `${blog}why-data-speed-sets-salestech-companies-apart/`,
		image: `${img}66d6a6b0eb578144fcb359ddedfe91114290c9d7-1520x800.webp`,
	},
	{
		title: "MySQL RDS Data Integration Into SingleStore",
		topic: "Tutorial",
		published: "2024-11-04",
		url: `${blog}mysql-rds-data-integration-into-singlestore/`,
		image: `${img}9a733f0cfeda407fa781cbe2eff7914e97850c52-2400x1260.webp`,
	},
];

// Newest first. Images are linked from their owners' servers, never copied,
// and show no photos of other people.
export const talks: Talk[] = [
	{
		title: "CDO boardroom: real-time intelligence",
		where: "CxO Institute · Chicago",
		date: "2026-11",
		url: "https://www.linkedin.com/posts/singlestore_ai-is-moving-to-the-point-of-action-most-activity-7533560866747662337-L487",
		image:
			"https://2r59nztcpugajogp.public.blob.vercel-storage.com/migrated/Chicago1-9eywegIDUXrTDapkC3RneSINaSR2dN.png",
	},
	{
		title: "Connecting enterprise data, analytics, and AI",
		where: "CxO Institute · Palo Alto",
		date: "2026-09",
		url: "https://www.linkedin.com/posts/cxoinstitute_cxoinstitute-paloalto-sanfrancisco-activity-7510431904249298944-1iOt",
		image:
			"https://media.licdn.com/dms/image/v2/D4D22AQEZI96dxnd8cw/feedshare-shrink_1280/B4DaDpQM67JEAQ-/0/1790619734198?e=2147483647&v=beta&t=uOX3iluzI8YCvWld1aVWKfFtE9bn2HtzeRH2JUBZ9rw",
	},
	{
		title: "AI readiness: why scaling AI starts with smarter data",
		where: "Executive dinner · Seattle",
		date: "2025-10",
		url: "https://www.commonsense.events/events/nl25-singlestore-ai-readiness-12/",
		image:
			"https://www.commonsense.events/wp-content/uploads/2025/07/Featured-Image_Singlestore-Oct-29.jpg",
	},
	{
		title: "AI in media: making every frame, ad, and interaction smarter",
		where: "Executive dinner · Los Angeles",
		date: "2025-06",
		url: "https://www.commonsense.events/events/nl25-singlestore-ai-in-media/",
		image:
			"https://www.commonsense.events/wp-content/uploads/2025/03/Featured_Singlestore-June-25.jpg",
	},
];

export const projects: Project[] = [
	{
		title: "MySQL RDS data integration",
		description: "CDK-deployed pipeline from Amazon RDS MySQL.",
		tags: "AWS CDK · MySQL",
		url: "https://github.com/s2-ktran/mysql-rds-singlestore",
		image: "/images/projects/mysql.jpg",
	},
	{
		title: "Kafka on EC2 with Terraform",
		description: "Kafka ingest into real-time database pipelines.",
		tags: "Terraform · Kafka",
		url: "https://github.com/s2-ktran/s2-iac-ec2-kafka",
		image: "/images/projects/kafka.jpg",
	},
	{
		title: "AI inventory detection",
		description: "Computer vision for fruit inventory on AWS.",
		tags: "AI/ML · AWS CDK",
		url: "https://github.com/ktptran/inventory-detection",
		image: "/images/projects/inventory.jpg",
	},
	{
		title: "Appointment scheduling study",
		description: "Probability model for a clinic reservation system.",
		tags: "Python · Probability",
		url: "https://github.com/warandstar/math381hallhealth",
		image: "/images/projects/study.jpg",
	},
];

export const work = {
	perPage: 6,
	tabs: {
		writing: {
			label: "Writing",
			intro: "Why AI in production fails on stale data, and how to fix it.",
		},
		events: {
			label: "Events",
			intro: "Public, customer-facing interactions with C-level executives.",
		},
		projects: {
			label: "Projects",
			intro: "Hands-on builds ranging from data pipelines to computer vision.",
		},
	},
} as const;

export const faq = {
	intro: "Quick answers about my background, results, and focus.",
	items: [
		{
			question: "Who is Kevin Tran?",
			answer: [
				"Kevin Tran is a Seattle-based solutions engineering leader and former AWS Solutions Architect who helps enterprises adopt real-time solutions for analytics and AI.",
			],
		},
		{
			question: "What results has Kevin Tran delivered?",
			answer: [
				"As a technical advisor, Kevin Tran has influenced $14M+ in ARR and reached 228% ACV attainment.",
				"He guided a MarTech platform’s migration off legacy systems that cut its costs by $2M+ a year, helped a SalesTech platform lift its end users’ revenue by about 15%, and architected the real-time attribution pipelines for an AdTech company, which eventually led to its acquisition.",
			],
		},
		{
			question: "What has Kevin Tran built as a leader?",
			answer: [
				"Kevin Tran leads a team of 8 solutions engineers for SingleStore’s Americas new business. Before that he led a GTMTech pod for AdTech, SalesTech, and MarTech, onboarded new solutions engineers, and built a certification program for future SE and FDE hires.",
			],
		},
		{
			question: "What does Kevin Tran speak about?",
			answer: [
				`Kevin Tran speaks about real-time data infrastructure for AI across different tech verticals. He’s spoken at executive boardrooms and dinners, and written ${articles.length} published articles on the topic.`,
			],
		},
	] satisfies FaqItem[],
};

export const cta =
	"Let’s talk! Reach out to me about real-time AI, data modernization, or solutions engineering.";

export const footerLinks: Link[] = [
	{ label: "LinkedIn", href: site.linkedin },
	{ label: "GitHub", href: site.github },
	{ label: "Resume", href: site.resume },
];

/** "Dec 2026" style label from an ISO date or month. */
export function monthLabel(iso: string): string {
	const [y, m] = iso.split("-").map(Number);
	const months = [
		"Jan", "Feb", "Mar", "Apr", "May", "Jun",
		"Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
	];
	return `${months[m - 1]} ${y}`;
}

/** "December 2026" style label for the footer. */
export function longMonthLabel(iso: string): string {
	const [y, m] = iso.slice(0, 7).split("-").map(Number);
	const months = [
		"January", "February", "March", "April", "May", "June",
		"July", "August", "September", "October", "November", "December",
	];
	return `${months[m - 1]} ${y}`;
}
