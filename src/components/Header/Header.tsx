import { halls, nav, site } from '@/content';

import {
	HallReadout,
	NavLinks,
	ProgressRail,
	type NavItem,
} from './Wayfinding';

const idOf = (href: string): string => href.slice(1);

/** The sign of each section, by the `id` of the section. The clients continue the archive. */
const SIGNS: Readonly<Record<string, string>> = {
	...Object.fromEntries(
		Object.values(halls).map((hall) => [idOf(hall.href), hall.sign]),
	),
	clients: halls.career.sign,
};

/** The sign before the first hall: the hero and the factory drawing. */
const ENTRANCE = 'Entree';

/** The sections without a link of their own, by the link that is on while they are on the screen. */
const ALSO: Readonly<Record<string, readonly string[]>> = {
	[halls.fallow.href]: [idOf(halls.cloud.href)],
	[halls.career.href]: ['clients'],
};

const ITEMS: readonly NavItem[] = nav.map((item) => ({
	...item,
	sections: [idOf(item.href), ...(ALSO[item.href] ?? [])],
}));

/**
 * The utility bar. On a narrow screen it has two rows: the name scrolls away and
 * the row with the links stays. On a wide screen it is one row that stays. It
 * shows where the visitor is: the link of the hall, the sign of the hall, and a
 * rail for the scroll position.
 */
export function Header() {
	return (
		<>
			{/* the target of the name link: the start of the document, not the bar that stays */}
			<span id="top" />
			<a
				href="#main"
				className="on-yellow surface sr-only z-[100] font-semibold focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:px-5 focus:py-3"
			>
				Skip to content
			</a>
			<header className="site-header on-black surface sticky -top-14 z-50 lg:top-0">
				<div className="bays lg:flex lg:h-[4.25rem] lg:items-center lg:justify-between lg:gap-8">
					<div className="flex h-14 items-center justify-between gap-3 lg:contents">
						<a
							href="#top"
							className="display-sm py-1 text-[1.375rem] tracking-[0.03em] whitespace-nowrap lg:mr-auto lg:text-[1.625rem] xl:mr-0"
						>
							{site.name}
						</a>
						<HallReadout signs={SIGNS} entrance={ENTRANCE} />
						<a
							href={`mailto:${site.email}`}
							className="on-yellow surface px-2.5 py-1.5 text-sm font-semibold whitespace-nowrap outline-offset-2 transition-colors duration-150 ease-out hover:bg-plaster focus-visible:outline-plaster sm:px-3.5 lg:order-last lg:text-[0.9375rem]"
						>
							<span className="max-[23.4rem]:hidden">{site.email}</span>
							<span className="min-[23.41rem]:hidden">Email</span>
						</a>
					</div>
					<nav
						aria-label="Primary"
						className="-mx-[var(--gutter)] border-t border-line px-[var(--gutter)] lg:mx-0 lg:border-0 lg:px-0"
					>
						<NavLinks items={ITEMS} />
					</nav>
				</div>
				<ProgressRail />
			</header>
		</>
	);
}
