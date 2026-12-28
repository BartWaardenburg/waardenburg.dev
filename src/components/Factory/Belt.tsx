import type { CSSProperties, ReactNode } from 'react';

/** The crates travel this number of crate lengths in one second. */
const SPEED = 1.15;

interface BeltProps {
	/** The travel of one loop: after it, each crate is where the next one was. */
	dx: number;
	dy: number;
	/** The part of the travel that sets the time, so belts that meet stay in step. */
	pitch: number;
	crate: number;
	children: ReactNode;
}

/**
 * A loop of the conveyor. `MotionRoot` adds the scroll speed to each `crates`
 * group, so all belts keep the same rate and a crate can go from one to the next.
 */
export function Belt({ dx, dy, pitch, crate, children }: BeltProps) {
	return (
		<g
			className="crates"
			style={
				{
					'--dx': `${dx.toFixed(1)}px`,
					'--dy': `${dy.toFixed(1)}px`,
					'--loop': `${(pitch / (crate * SPEED)).toFixed(3)}s`,
				} as CSSProperties
			}
		>
			{children}
		</g>
	);
}
