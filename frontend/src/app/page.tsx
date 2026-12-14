import {
	About,
	Cta,
	Faq,
	Hero,
	SiteFooter,
	SiteNav,
	Stats,
	Work,
} from "./components/Sections";
import { jsonLdString } from "./lib/jsonld";

// Server Component: all text ships in the HTML. Only the Work tabs are a client component.
export default function Home() {
	return (
		<div className="page">
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{ __html: jsonLdString() }}
			/>
			<SiteNav />
			<main id="top" className="container-main">
				<Hero />
				<Stats />
				<About />
				<Work />
				<Faq />
				<Cta />
				<SiteFooter />
			</main>
		</div>
	);
}
