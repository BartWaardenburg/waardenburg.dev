'use client';

import { useSyncExternalStore } from 'react';

// One observer for the page. It reports the section that crosses a line a little
// above the middle of the screen.
let active: string | null = null;
let observer: IntersectionObserver | null = null;
const listeners = new Set<() => void>();
const crossing = new Set<Element>();

const start = (): void => {
	const sections = [...document.querySelectorAll('main section[id]')];
	observer = new IntersectionObserver(
		(entries) => {
			for (const entry of entries) {
				if (entry.isIntersecting) crossing.add(entry.target);
				else crossing.delete(entry.target);
			}
			// sections can nest or touch: the last one in the document wins
			const next = sections.findLast((s) => crossing.has(s))?.id ?? null;
			if (next === active) return;
			active = next;
			for (const listener of listeners) listener();
		},
		{ rootMargin: '-45% 0px -55% 0px' },
	);
	for (const section of sections) observer.observe(section);
};

const subscribe = (listener: () => void): (() => void) => {
	listeners.add(listener);
	if (!observer) start();
	return () => {
		listeners.delete(listener);
		if (listeners.size > 0) return;
		observer?.disconnect();
		observer = null;
		crossing.clear();
	};
};

/** The `id` of the section that the visitor is in, or `null` above the first one. */
export function useActiveSection(): string | null {
	return useSyncExternalStore(
		subscribe,
		() => active,
		() => null,
	);
}
