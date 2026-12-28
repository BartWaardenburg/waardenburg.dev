'use client';

import { motion, useScroll, useTransform } from 'motion/react';

import { Bridge } from '@/components/Factory';
import { usePrefersReducedMotion } from '@/lib/usePrefersReducedMotion';

/** The bridge rises this far, in units of the drawing, while the hero scrolls away. */
const RISE = -64;
const SCROLL_RANGE = 900;

/**
 * The conveyor bridge of the hero. It comes in from the right and lands on the
 * rule. While the hero scrolls away, the bridge moves a little slower than the
 * headline, so it stands behind it.
 */
export function HeroBridge() {
	const reduce = usePrefersReducedMotion();
	const { scrollY } = useScroll();
	const y = useTransform(scrollY, [0, SCROLL_RANGE], [0, RISE]);
	return (
		<svg
			viewBox="0 0 700 300"
			preserveAspectRatio="xMaxYMax meet"
			aria-hidden
			className="factory-view hero-bridge absolute right-[calc(50%-50cqw)] bottom-0 hidden h-auto w-[48cqw] overflow-visible [clip-path:inset(-50%_0_0_0)] md:block"
		>
			<motion.g style={{ y: reduce ? 0 : y }}>
				<Bridge
					from={[720, 24]}
					to={[60, 330]}
					height={74}
					bay={30}
					spacing={104}
					crate={36}
					stroke={4}
				/>
			</motion.g>
		</svg>
	);
}
