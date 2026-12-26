'use client';

import {
	motion,
	useMotionValueEvent,
	useReducedMotion,
	useScroll,
} from 'motion/react';
import { useEffect, useRef, useState } from 'react';

import { nav } from '@/content';

const MENU_ID = 'site-menu';
/** The `lg` breakpoint, where the links in the bar replace the menu. */
const WIDE = '(min-width: 64rem)';

export function Header() {
	const ref = useRef<HTMLElement>(null);
	const toggle = useRef<HTMLButtonElement>(null);
	const reduce = useReducedMotion();
	const { scrollY } = useScroll();
	const [hidden, setHidden] = useState(false);
	const [solid, setSolid] = useState(false);
	const [open, setOpen] = useState(false);

	useMotionValueEvent(scrollY, 'change', (y) => {
		const prev = scrollY.getPrevious() ?? 0;
		// a header with keyboard focus in it stays on the screen
		const focused = ref.current?.querySelector(':focus-visible') != null;
		setHidden(y > prev && y > 400 && !focused);
		setSolid(y > 40);
	});

	useEffect(() => {
		if (!open) return;
		const onKeyDown = (e: KeyboardEvent) => {
			if (e.key !== 'Escape') return;
			setOpen(false);
			toggle.current?.focus();
		};
		const onPointerDown = (e: PointerEvent) => {
			if (e.target instanceof Node && !ref.current?.contains(e.target))
				setOpen(false);
		};
		const wide = window.matchMedia(WIDE);
		const onWide = () => setOpen(false);
		wide.addEventListener('change', onWide);
		document.addEventListener('keydown', onKeyDown);
		document.addEventListener('pointerdown', onPointerDown);
		return () => {
			wide.removeEventListener('change', onWide);
			document.removeEventListener('keydown', onKeyDown);
			document.removeEventListener('pointerdown', onPointerDown);
		};
	}, [open]);

	return (
		<>
			<a
				href="#main"
				className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:bg-ink focus:px-4 focus:py-2 focus:text-cream"
			>
				Skip to content
			</a>
			<motion.header
				ref={ref}
				className="fixed inset-x-0 top-0 z-50"
				animate={{ y: hidden && !open ? '-110%' : '0%' }}
				transition={{ duration: reduce ? 0 : 0.5, ease: [0.16, 1, 0.3, 1] }}
				onClick={(e) => {
					if (e.target instanceof Element && e.target.closest('a'))
						setOpen(false);
				}}
				onFocus={() => setHidden(false)}
				onBlur={(e) => {
					// only when focus moves on to the page, not when it is lost
					if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget))
						setOpen(false);
				}}
			>
				<div
					className={`transition-[background-color,box-shadow] duration-500 ${solid || open ? 'bg-bg shadow-[0_14px_24px_-20px_rgb(54_30_12/0.55)]' : ''}`}
				>
					<div className="mx-auto flex max-w-[1440px] items-center justify-between gap-4 px-5 py-3 md:px-10">
						<a href="#top" className="group flex items-center gap-3">
							<span className="sr-only">Back to top: </span>
							<span className="text-lg font-extrabold tracking-tight whitespace-nowrap">
								Bart Waardenburg
							</span>
						</a>
						<nav aria-label="Primary" className="hidden lg:block">
							<ul className="flex items-center gap-7">
								{nav.map((item) => (
									<li key={item.href}>
										<a
											href={item.href}
											className="stroke-link bg-[length:0%_0.16em] py-1 font-medium hover:bg-[length:100%_0.16em] hover:text-fg"
										>
											{item.label}
										</a>
									</li>
								))}
							</ul>
						</nav>
						<div className="flex items-center gap-2">
							<a
								href="#contact"
								className="btn btn-ink btn-sm hidden min-[375px]:inline-flex"
							>
								Let&apos;s talk
							</a>
							<button
								ref={toggle}
								type="button"
								aria-label="Menu"
								aria-expanded={open}
								aria-controls={MENU_ID}
								onClick={() => setOpen((was) => !was)}
								className="-mr-2.5 grid size-11 cursor-pointer place-items-center lg:hidden"
							>
								<svg
									viewBox="0 0 20 20"
									aria-hidden
									fill="none"
									stroke="currentColor"
									strokeWidth="2.2"
									strokeLinecap="round"
									className="size-6"
								>
									<path
										d={
											open
												? 'M4.5 4.5l11 11M15.5 4.5l-11 11'
												: 'M3 7h14M3 13h14'
										}
									/>
								</svg>
							</button>
						</div>
					</div>
				</div>
				<nav
					id={MENU_ID}
					aria-label="Menu"
					hidden={!open}
					data-lenis-prevent
					className="sheet absolute top-full right-5 left-5 mt-2 max-h-[calc(100svh-6rem)] overflow-y-auto p-3 sm:left-auto sm:w-72 md:right-10 lg:hidden"
				>
					<ul>
						{[...nav, { href: '#contact', label: 'Contact' }].map((item) => (
							<li
								key={item.href}
								className="border-t border-line first:border-t-0"
							>
								<a
									href={item.href}
									className="flex min-h-12 items-center rounded-md px-3 text-lg font-semibold hover:bg-sun/40 focus-visible:-outline-offset-2"
								>
									{item.label}
								</a>
							</li>
						))}
					</ul>
				</nav>
			</motion.header>
		</>
	);
}
