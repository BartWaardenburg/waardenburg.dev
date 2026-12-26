'use client';

import Lenis from 'lenis';
import { useEffect } from 'react';

/** Inertial scrolling, off for people who prefer reduced motion. */
export function SmoothScroll() {
	useEffect(() => {
		if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
		const lenis = new Lenis({
			duration: 1.15,
			easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
			autoRaf: true,
		});
		// A click from the keyboard has no `detail`. It keeps the instant jump of the
		// browser: a smooth scroll would move away from the control that gets focus next.
		const onClick = (e: MouseEvent) => {
			if (e.detail === 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
			if (!(e.target instanceof Element)) return;
			const hash = e.target.closest('a[href^="#"]')?.getAttribute('href');
			if (hash) lenis.scrollTo(hash);
		};
		window.addEventListener('click', onClick);
		return () => {
			window.removeEventListener('click', onClick);
			lenis.destroy();
		};
	}, []);
	return null;
}
