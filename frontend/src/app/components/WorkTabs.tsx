"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import {
	articles,
	monthLabel,
	projects,
	talks,
	work,
} from "../data/data";
import { newTab } from "./external";

type TabId = keyof typeof work.tabs;

type CardItem = {
	key: string;
	href: string;
	image: string;
	tag: string;
	title: string;
	sub: React.ReactNode;
};

const ORDER: TabId[] = ["writing", "events", "projects"];
const PER = work.perPage;

// Bind each tag's inner " · " to the word before it, so a wrapped tag never starts a line with a dot.
const bind = (s: string) => s.replace(/ · /g, " · ");

const chunk = <T,>(list: T[]): T[][] =>
	Array.from({ length: Math.ceil(list.length / PER) }, (_, i) => list.slice(i * PER, i * PER + PER));

const items: Record<TabId, CardItem[]> = {
	writing: articles.map((a) => ({
		key: a.url,
		href: a.url,
		image: a.image,
		tag: a.topic,
		title: a.title,
		sub: <time dateTime={a.published}>{monthLabel(a.published)}</time>,
	})),
	events: talks.map((t) => ({
		key: t.url,
		href: t.url,
		image: t.image,
		tag: bind(t.where),
		title: t.title,
		sub: <time dateTime={t.date}>{monthLabel(t.date)}</time>,
	})),
	projects: projects.map((p) => ({
		key: p.url,
		href: p.url,
		image: p.image,
		tag: bind(p.tags),
		title: p.title,
		sub: p.description,
	})),
};

export default function WorkTabs() {
	const [tab, setTab] = useState<TabId>("writing");
	const [page, setPage] = useState(0);
	const panelsRef = useRef<HTMLDivElement>(null);
	const pageChanged = useRef(false);

	const list = items[tab];
	const pages = Math.max(1, Math.ceil(list.length / PER));
	const current = Math.min(page, pages - 1);

	// After Previous/Next, bring the new cards into view (matters on phones) and move focus to them.
	useEffect(() => {
		if (!pageChanged.current) return;
		pageChanged.current = false;
		const el = panelsRef.current;
		if (!el) return;
		if (el.getBoundingClientRect().top < 0) {
			const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
			el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
		}
		el.focus({ preventScroll: true });
	}, [page]);

	const select = (id: TabId) => {
		setTab(id);
		setPage(0);
	};

	const go = (n: number) => {
		if (n < 0 || n >= pages) return;
		pageChanged.current = true;
		setPage(n);
	};

	const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
		let i = ORDER.indexOf(tab);
		if (e.key === "ArrowRight") i = (i + 1) % ORDER.length;
		else if (e.key === "ArrowLeft") i = (i + ORDER.length - 1) % ORDER.length;
		else if (e.key === "Home") i = 0;
		else if (e.key === "End") i = ORDER.length - 1;
		else return;
		e.preventDefault();
		select(ORDER[i]);
		document.getElementById(`tab-${ORDER[i]}`)?.focus();
	};

	const first = current * PER + 1;
	const last = Math.min(list.length, current * PER + PER);
	const shown = `Showing ${first === last ? first : `${first}–${last}`} of ${list.length}`;

	return (
		<>
			<div role="tablist" aria-label="Work" className="tablist" onKeyDown={onKeyDown}>
				{ORDER.map((id) => (
					<button
						key={id}
						id={`tab-${id}`}
						className="tab"
						type="button"
						role="tab"
						aria-controls={`panel-${id}`}
						aria-selected={tab === id}
						tabIndex={tab === id ? 0 : -1}
						onClick={() => select(id)}
					>
						{work.tabs[id].label}
					</button>
				))}
			</div>

			<div className="stack">
				{ORDER.map((id) => (
					<p
						key={id}
						className={`section-intro${tab === id ? "" : " is-hidden"}`}
						aria-hidden={tab !== id}
					>
						{work.tabs[id].intro}
					</p>
				))}
			</div>

			{/* Every card stays in the server HTML for crawlers. Every page of every tab shares one
			    grid cell and only the current one is visible, so the area is always as tall as the
			    tallest page and never changes height when switching tabs or pages. */}
			<div className="stack" id="work-panels" ref={panelsRef} tabIndex={-1} aria-label="Work items">
				{ORDER.map((id) => {
					const active = tab === id;
					return (
						<div
							key={id}
							role="tabpanel"
							id={`panel-${id}`}
							aria-labelledby={`tab-${id}`}
							aria-hidden={!active}
							className={`stack panel-stack${active ? "" : " is-hidden"}`}
						>
							{chunk(items[id]).map((pageItems, p) => {
								const shownPage = active && p === current;
								return (
									<div
										key={p}
										className={`panel${shownPage ? "" : " is-hidden"}`}
										aria-hidden={!shownPage}
									>
										{pageItems.map((item) => (
											<a key={item.key} className="card" href={item.href} {...newTab}>
												{/* eslint-disable-next-line @next/next/no-img-element -- linked from the owner's server, never copied */}
												<img
													className="card-img"
													src={item.image}
													alt=""
													width={600}
													height={316}
													loading="lazy"
													decoding="async"
												/>
												<span className="card-body">
													<span className="card-tag">{item.tag}</span>{" "}
													<span className="card-title">{item.title}</span>{" "}
													<span className="card-sub">{item.sub}</span>
												</span>
											</a>
										))}
									</div>
								);
							})}
						</div>
					);
				})}
			</div>

			<div className={pages > 1 ? undefined : "is-hidden"} aria-hidden={pages <= 1}>
				<nav aria-label="Work pages" className="pager">
					<span aria-live="polite" className="pager-count">
						{shown}
					</span>
					<span className="pager-controls">
						<button
							className="pager-btn"
							type="button"
							aria-disabled={current === 0}
							onClick={() => go(current - 1)}
						>
							Previous
						</button>
						<span className="pager-label">
							Page {current + 1} of {pages}
						</span>
						<button
							className="pager-btn"
							type="button"
							aria-disabled={current >= pages - 1}
							onClick={() => go(current + 1)}
						>
							Next
						</button>
					</span>
				</nav>
			</div>
		</>
	);
}
