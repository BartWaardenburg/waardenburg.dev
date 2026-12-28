import { useId, type CSSProperties } from 'react';

type Point = readonly [x: number, y: number];

export interface BridgeProps {
	/** The top edge of the bridge, from the high end to the low end or the reverse. */
	from: Point;
	to: Point;
	/** The vertical height of the bridge. */
	height: number;
	/** The distance between two mullions. */
	bay: number;
	/** The distance between two crates. More distance means fewer crates. */
	spacing: number;
	crate: number;
	stroke: number;
	/** The place of the bridge in the order in which the factory drawing is built. */
	order?: number;
}

/** The crates travel this number of crate lengths in one second. */
const SPEED = 1.15;

/** A glazed conveyor bridge between two halls, drawn in elevation, with crates inside. */
export function Bridge({
	from,
	to,
	height,
	bay,
	spacing,
	crate,
	stroke,
	order = 0,
}: BridgeProps) {
	const clip = useId();
	const [x1, y1] = from;
	const [x2, y2] = to;
	const run = x2 - x1;
	const slope = (y2 - y1) / run;
	const at = (x: number) => y1 + (x - x1) * slope;
	const outline = `M${x1} ${y1}L${x2} ${y2}V${y2 + height}L${x1} ${y1 + height}Z`;

	const step = Math.sign(run) * bay;
	const mullions = Array.from(
		{ length: Math.max(0, Math.ceil(Math.abs(run) / bay) - 1) },
		(_, i) => {
			const x = x1 + step * (i + 1);
			return `M${x} ${at(x).toFixed(1)}v${height}`;
		},
	).join('');
	const transom = `M${x1} ${y1 + height * 0.34}L${x2} ${y2 + height * 0.34}`;

	// The conveyor is a loop: after one spacing, each crate is where the next one was.
	const dx = Math.sign(run) * spacing;
	const count = Math.ceil(Math.abs(run) / spacing) + 2;
	const angle = (Math.atan(slope) * 180) / Math.PI;

	return (
		<g className="span" style={{ '--n': order } as CSSProperties}>
			<clipPath id={clip}>
				<path d={outline} />
			</clipPath>
			<path d={outline} className="fill-plaster" />
			<g clipPath={`url(#${clip})`}>
				<g
					className="crates"
					style={
						{
							'--dx': `${dx}px`,
							'--dy': `${(dx * slope).toFixed(1)}px`,
							'--loop': `${(spacing / (crate * SPEED)).toFixed(2)}s`,
						} as CSSProperties
					}
				>
					{Array.from({ length: count }, (_, i) => {
						const x = x1 + dx * (i - 0.5);
						return (
							<rect
								key={i}
								x={-crate / 2}
								y={-crate - stroke / 2}
								width={crate}
								height={crate}
								transform={`translate(${x.toFixed(1)} ${(at(x) + height).toFixed(1)}) rotate(${angle.toFixed(2)})`}
								className="fill-yellow stroke-ink"
								strokeWidth={stroke * 0.75}
							/>
						);
					})}
				</g>
			</g>
			<path
				d={mullions + transom}
				className="fill-none stroke-ink"
				strokeWidth={stroke * 0.4}
			/>
			<path d={outline} className="fill-none stroke-ink" strokeWidth={stroke} />
		</g>
	);
}
