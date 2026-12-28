'use client';

import {
	animate,
	useInView,
	useMotionValue,
	type MotionValue,
} from 'motion/react';
import { useCallback, useEffect, useState, type RefObject } from 'react';

import { usePrefersReducedMotion } from './usePrefersReducedMotion';

interface Replay {
	/** From 0 to 1. */
	progress: MotionValue<number>;
	/** Plays the animation again from the start. */
	replay: () => void;
}

/**
 * Progress from 0 to 1 that plays when the element is seen, and again on each
 * `replay`. The server HTML and people who prefer reduced motion get the end state.
 */
export function useReplay(
	ref: RefObject<HTMLElement | null>,
	duration: number,
): Replay {
	const progress = useMotionValue(1);
	const reduce = usePrefersReducedMotion();
	const inView = useInView(ref, { once: true, margin: '0px 0px -15% 0px' });
	const [run, setRun] = useState(0);

	useEffect(() => {
		if (reduce) {
			progress.set(1);
			return;
		}
		progress.set(0);
		if (!inView) return;
		const controls = animate(progress, 1, { duration, ease: 'linear' });
		return () => controls.stop();
	}, [duration, inView, progress, reduce, run]);

	const replay = useCallback(() => setRun((n) => n + 1), []);
	return { progress, replay };
}
