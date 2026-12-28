'use client';

import { motion, useScroll, useSpring } from 'motion/react';
import { useEffect, useRef, useState } from 'react';

import { SplitFlap } from '@/components/Motion/SplitFlap';
import { useActiveSection } from '@/lib/useActiveSection';
import { usePrefersReducedMotion } from '@/lib/usePrefersReducedMotion';

const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;

export interface NavItem {
	href: string;
	label: string;
	/** The `id` of each section that belongs to this link. */
	sections: readonly string[];
}

/**
 * The links of the header. A yellow bar slides below the link of the hall that the
 * visitor is in.
 */
export function NavLinks({ items }: { items: readonly NavItem[] }) {
	const section = useActiveSection();
	const current = items.find(
		(item) => section && item.sections.includes(section),
	);
	const list = useRef<HTMLUListElement>(null);
	const [bar, setBar] = useState<{ x: number; width: number } | null>(null);

	useEffect(() => {
		const ul = list.current;
		if (!ul) return;
		const measure = (): void => {
			const link = current
				? ul.querySelector<HTMLElement>(`a[href="${current.href}"]`)
				: null;
			setBar(link ? { x: link.offsetLeft, width: link.offsetWidth } : null);
		};
		measure();
		// the widths change when the web font arrives and when the screen turns
		const observer = new ResizeObserver(measure);
		observer.observe(ul);
		return () => observer.disconnect();
	}, [current]);

	return (
		<ul
			ref={list}
			className="relative flex h-11 items-center justify-between gap-2 text-xs min-[23.4rem]:gap-3.5 min-[23.4rem]:text-sm sm:justify-start sm:gap-8 lg:text-[0.9375rem]"
		>
			{items.map((item) => (
				<li key={item.href}>
					<a
						href={item.href}
						aria-current={item === current ? 'location' : undefined}
						className="block py-2 font-medium whitespace-nowrap -outline-offset-2 transition-colors duration-150 ease-out hover:text-yellow aria-[current]:text-yellow"
					>
						{item.label}
					</a>
				</li>
			))}
			<motion.li
				aria-hidden
				role="presentation"
				initial={false}
				animate={{
					x: bar?.x ?? 0,
					scaleX: bar?.width ?? 0,
					opacity: bar ? 1 : 0,
				}}
				transition={{ duration: 0.34, ease: EASE_OUT_EXPO }}
				className="pointer-events-none absolute bottom-1.5 left-0 h-[3px] w-px origin-left bg-yellow"
			/>
		</ul>
	);
}

interface HallReadoutProps {
	/** The sign of each section, by the `id` of the section. */
	signs: Readonly<Record<string, string>>;
	/** The sign above the first hall. */
	entrance: string;
}

/** The readout next to the name: the sign of the hall that the visitor is in. */
export function HallReadout({ signs, entrance }: HallReadoutProps) {
	const section = useActiveSection();
	const sign = (section && signs[section]) || entrance;
	return (
		<p
			aria-hidden
			className="label hidden items-center gap-2.5 text-yellow xl:mr-auto xl:flex"
		>
			<span className="lamp" data-on="" />
			<span lang="nl" className="min-w-[8ch]">
				<SplitFlap text={sign} />
			</span>
		</p>
	);
}

/** A hairline on the bottom edge of the header. It shows how far the page is scrolled. */
export function ProgressRail() {
	const reduce = usePrefersReducedMotion();
	const { scrollYProgress } = useScroll();
	const eased = useSpring(scrollYProgress, {
		stiffness: 240,
		damping: 38,
		mass: 0.4,
	});
	return (
		<motion.div
			aria-hidden
			className="pointer-events-none absolute inset-x-0 bottom-0 h-0.5 origin-left bg-yellow"
			style={{ scaleX: reduce ? scrollYProgress : eased }}
		/>
	);
}
