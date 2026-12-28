'use client';

import { animate, useInView } from 'motion/react';
import { useEffect, useRef, useState } from 'react';

import { usePrefersReducedMotion } from '@/lib/usePrefersReducedMotion';

const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
/** The time of one flap. */
const STEP_MS = 42;
/** All flaps turn for this number of steps before the first one stops. */
const LEAD = 4;
/** The flaps stop from left to right, in this number of steps. */
const SPREAD = 10;

/** The board at one step. A flap that still turns shows another character. */
const frameAt = (text: string, step: number): string => {
	const last = Math.max(1, text.length - 1);
	return [...text]
		.map((char, i) => {
			const stop = LEAD + Math.round((i / last) * SPREAD);
			if (char === ' ' || step >= stop) return char;
			return GLYPHS[(char.charCodeAt(0) + step * 7 + i * 3) % GLYPHS.length];
		})
		.join('');
};

interface SplitFlapProps {
	text: string;
	className?: string;
}

/**
 * Text on a split-flap board, as on a departure board in a station. The flaps
 * turn when the text enters the screen, and again each time the text changes.
 * The real text is always in the HTML. It keeps the size, so nothing moves.
 */
export function SplitFlap({
	text,
	className = 'inline-block',
}: SplitFlapProps) {
	const ref = useRef<HTMLSpanElement>(null);
	const reduce = usePrefersReducedMotion();
	const inView = useInView(ref, { once: true, margin: '0px 0px -8% 0px' });
	const [frame, setFrame] = useState<string | null>(null);
	/** The text that the board shows. A board that is on the screen at the start does not turn. */
	const settled = useRef<string | null>(null);

	useEffect(() => {
		const el = ref.current;
		if (el && el.getBoundingClientRect().top < window.innerHeight) {
			settled.current = el.textContent;
		}
	}, []);

	useEffect(() => {
		if (reduce || !inView || settled.current === text) return;
		settled.current = text;
		const steps = LEAD + SPREAD;
		const controls = animate(0, steps, {
			duration: (steps * STEP_MS) / 1000,
			ease: 'linear',
			onUpdate: (step) => setFrame(frameAt(text, Math.floor(step))),
			onComplete: () => setFrame(null),
		});
		return () => {
			controls.stop();
			setFrame(null);
		};
	}, [inView, reduce, text]);

	return (
		<span ref={ref} className={`relative ${className}`}>
			<span className={frame === null ? undefined : 'opacity-0'}>{text}</span>
			{frame !== null && (
				<span aria-hidden className="absolute inset-0 overflow-clip">
					{frame}
				</span>
			)}
		</span>
	);
}
