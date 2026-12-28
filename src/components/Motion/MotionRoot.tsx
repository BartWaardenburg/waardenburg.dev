'use client';

import {
	MotionConfig,
	useMotionValueEvent,
	useScroll,
	useSpring,
	useVelocity,
} from 'motion/react';
import { useEffect, useRef, type ReactNode } from 'react';

import { usePrefersReducedMotion } from '@/lib/usePrefersReducedMotion';

/** Elements that enter the screen together start one after the other, up to this number. */
const MAX_ORDER = 8;

/**
 * Marks each `[data-reveal]` element when it enters the screen. The CSS in
 * `globals.css` plays the animation. An element that is on the screen, or above
 * it, when the page opens gets `was`: it stands still.
 */
function useReveals(): void {
	useEffect(() => {
		const root = document.documentElement;
		const waiting = new Set<HTMLElement>();
		const show = (el: HTMLElement, order: number): void => {
			el.style.setProperty('--d', String(Math.min(order, MAX_ORDER)));
			el.dataset.seen = 'in';
			waiting.delete(el);
			observer.unobserve(el);
		};
		// An element counts as seen when it is a little above the bottom edge.
		const observer = new IntersectionObserver(
			(entries) => {
				let order = 0;
				for (const entry of entries) {
					const el = entry.target;
					if (entry.isIntersecting && el instanceof HTMLElement) {
						show(el, order++);
					}
				}
			},
			{ rootMargin: '0px 0px -8% 0px' },
		);
		// At the end of the page, an element can be too low to pass that line.
		const showRest = (): void => {
			if (window.innerHeight + window.scrollY < root.scrollHeight - 2) return;
			let order = 0;
			for (const el of waiting) show(el, order++);
		};

		for (const el of document.querySelectorAll<HTMLElement>('[data-reveal]')) {
			if (el.dataset.seen) continue;
			if (el.getBoundingClientRect().top < window.innerHeight) {
				el.dataset.seen = 'was';
			} else {
				waiting.add(el);
				observer.observe(el);
			}
		}
		window.addEventListener('scroll', showRest, { passive: true });
		root.dataset.motion = 'on';
		return () => {
			observer.disconnect();
			window.removeEventListener('scroll', showRest);
			delete root.dataset.motion;
		};
	}, []);
}

const isConveyor = (animation: Animation): boolean =>
	animation instanceof CSSAnimation && animation.animationName === 'conveyor';

/** The scroll speed, in px per second, that adds one time the speed of the conveyor. */
const PX_PER_RATE = 320;
const MAX_PUSH = 7;

/**
 * The conveyors run on CSS. This hook adds the speed of the scroll to them, and
 * stops the conveyors that are not on the screen.
 */
function useConveyorDrive(): void {
	const reduce = usePrefersReducedMotion();
	const { scrollY } = useScroll();
	const speed = useSpring(useVelocity(scrollY), {
		stiffness: 160,
		damping: 34,
	});
	const belts = useRef<Animation[]>([]);
	const pushed = useRef(false);

	useEffect(() => {
		if (!reduce) return;
		for (const belt of belts.current) belt.updatePlaybackRate(1);
		pushed.current = false;
	}, [reduce]);

	useMotionValueEvent(speed, 'change', (v) => {
		if (reduce) return;
		const push = Math.min(Math.abs(v) / PX_PER_RATE, MAX_PUSH);
		const moving = push > 0.02;
		// a new push: the screen size can have changed which conveyors run
		if (moving && !pushed.current) {
			belts.current = document.getAnimations().filter(isConveyor);
		}
		pushed.current = moving;
		for (const belt of belts.current) {
			belt.updatePlaybackRate(moving ? 1 + push : 1);
		}
	});

	useEffect(() => {
		const observer = new IntersectionObserver((entries) => {
			for (const entry of entries) {
				entry.target.toggleAttribute('data-idle', !entry.isIntersecting);
			}
		});
		for (const view of document.querySelectorAll('.factory-view')) {
			observer.observe(view);
		}
		return () => observer.disconnect();
	}, []);
}

/**
 * The machine room of the page. It gives Motion the motion preference of the
 * visitor, starts the reveals and drives the conveyors.
 */
export function MotionRoot({ children }: { children: ReactNode }) {
	useReveals();
	useConveyorDrive();
	return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
