import Image from "next/image";
import {
	about,
	credentials,
	CONTENT_DATE,
	cta,
	faq,
	footerLinks,
	hero,
	longMonthLabel,
	site,
	stats,
} from "../data/data";
import { newTab } from "./external";
import WorkTabs from "./WorkTabs";

const mailto = `mailto:${site.email}`;

export function SiteNav() {
	return (
		<nav className="site-nav" aria-label="Main">
			<div className="site-nav-inner">
				<a href="#top" aria-label="Back to top" className="logo-link">
					<Image src={site.logo} alt="" width={40} height={40} priority />
				</a>
				<div className="navlinks">
					<a className="navlink" href="#about">About</a>
					<a className="navlink" href="#work">Work</a>
					<a className="navlink" href="#faq">FAQ</a>
					<a className="navcta" href={mailto}>Contact</a>
				</div>
			</div>
		</nav>
	);
}

export function Hero() {
	return (
		<section className="hero">
			<div className="hero-text">
				<h1 className="hero-title">
					<span className="hero-greeting">{hero.greeting}</span> {hero.name}
				</h1>
				<p className="role">{hero.role}</p>
				<p className="tagline">{hero.tagline}</p>
				<div className="hero-actions">
					<a className="btn btn-primary" href={site.linkedin} {...newTab}>
						Connect on LinkedIn
					</a>
					<a className="btn btn-secondary" href={site.resume} {...newTab}>
						Resume
					</a>
				</div>
			</div>
			<Image
				className="hero-photo"
				src={site.headshot.src}
				alt={site.headshot.alt}
				width={site.headshot.width}
				height={site.headshot.height}
				priority
			/>
		</section>
	);
}

export function Stats() {
	return (
		<section aria-label="Highlights" className="stats">
			{stats.map((s) => (
				<div key={s.value} className="stat">
					<span className="stat-num">{s.value}</span>
					<span className="stat-label">
						{s.label} <span className="stat-detail">{s.detail}</span>
					</span>
				</div>
			))}
		</section>
	);
}

export function About() {
	return (
		<section id="about" className="section">
			<h2 className="section-title">About</h2>
			<p className="about-lead">{about.lead}</p>
			<div className="proofs">
				{about.proof.map((p) => (
					<div key={p.title} className="proof">
						<span className="proof-title">{p.title}</span>
						<span className="proof-body">{p.body}</span>
					</div>
				))}
			</div>
			<div id="certifications" className="creds">
				<div className="creds-text">
					<span className="creds-title">{credentials.length}&nbsp;AWS credentials</span>
					<span className="creds-summary">{about.credentialsSummary}</span>
				</div>
				<div className="badges">
					{credentials.map((c) => (
						<a key={c.href} className="badge" href={c.href} title={c.name} {...newTab}>
							<Image src={c.image} alt={c.name} width={64} height={64} />
						</a>
					))}
				</div>
			</div>
		</section>
	);
}

export function Work() {
	return (
		<section id="work" className="section">
			<h2 className="section-title">Work</h2>
			<WorkTabs />
		</section>
	);
}

export function Faq() {
	return (
		<section id="faq" className="section">
			<h2 className="section-title">FAQ</h2>
			<p className="section-intro faq-intro">{faq.intro}</p>
			<div className="faq-cols">
				{faq.items.map((item) => (
					<div key={item.question} className="faq-item">
						<h3 className="faq-q">{item.question}</h3>
						{item.answer.map((para) => (
							<p key={para} className="faq-a">
								{para}
							</p>
						))}
					</div>
				))}
			</div>
		</section>
	);
}

export function Cta() {
	return (
		<section className="cta" aria-label="Contact">
			<p className="cta-line">{cta}</p>
			<a className="btn btn-primary" href={mailto}>
				Get in touch
			</a>
		</section>
	);
}

export function SiteFooter() {
	return (
		<footer className="footer">
			<span className="footer-meta">
				<span>© {CONTENT_DATE.slice(0, 4)} {site.name}</span>
				<span aria-hidden="true" className="sep">·</span>
				<span>{site.location}</span>
				<span aria-hidden="true" className="sep">·</span>
				<span>
					Last updated <time dateTime={CONTENT_DATE.slice(0, 10)}>{longMonthLabel(CONTENT_DATE)}</time>
				</span>
			</span>
			<span className="footer-links">
				{footerLinks.map((l) => (
					<a key={l.label} className="footer-link" href={l.href} {...newTab}>
						{l.label}
					</a>
				))}
			</span>
		</footer>
	);
}
