import { useId, type CSSProperties } from 'react';

import { Belt } from './Belt';
import { Crate, type CrateKind } from './Crate';
import { n, range } from './geometry';

type Point = readonly [x: number, y: number];

export interface BridgeProps {
	/** The top edge of the glass, from the end where the crates come in. */
	from: Point;
	to: Point;
	/** The vertical height from the roof to the bottom of the girder. */
	height: number;
	/** The distance between two mullions. */
	bay: number;
	/** The distance between two crates. More distance means fewer crates. */
	spacing: number;
	crate: number;
	stroke: number;
	kind?: CrateKind;
	/** The place of one crate at the start of the loop. It keeps two belts in step. */
	phase?: number;
	/** The place of the bridge in the order in which the factory drawing is built. */
	order?: number;
	/** A lattice pylon below the bridge, from the girder to the ground. */
	pylon?: { x: number; ground: number };
}

/** The share of the height that is girder. The belt runs on top of it. */
export const GIRDER = 0.13;

/** A lattice pylon: two legs on a foot, with braces between them. */
const trestle = (
	x: number,
	top: number,
	ground: number,
	width: number,
): string => {
	const panels = Math.max(2, Math.round((ground - top) / width));
	const pitch = (ground - top) / panels;
	const [a, b] = [x - width / 2, x + width / 2];
	const braces = range(panels)
		.map((i) => {
			const y = top + pitch * i;
			return `M${n(a)} ${n(y)}L${n(b)} ${n(y + pitch)}M${n(b)} ${n(y)}L${n(a)} ${n(y + pitch)}M${n(a)} ${n(y + pitch)}H${n(b)}`;
		})
		.join('');
	return `${braces}M${n(a)} ${n(top - width * 0.3)}V${n(ground)}M${n(b)} ${n(top - width * 0.3)}V${n(ground)}M${n(a - width * 0.35)} ${n(ground)}h${n(width * 1.7)}`;
};

/**
 * A `transportbrug` between two halls: a white roof slab, a glazed steel truss, a
 * roller conveyor with crates, and a dark girder. Steel collars hold both ends.
 */
export function Bridge({
	from,
	to,
	height,
	bay,
	spacing,
	crate,
	stroke,
	kind = 'checked',
	phase,
	order = 0,
	pylon,
}: BridgeProps) {
	const clip = useId();
	const [x1, y1] = from;
	const [x2, y2] = to;
	const run = x2 - x1;
	const way = Math.sign(run);
	const length = Math.abs(run);
	const slope = (y2 - y1) / run;
	const at = (x: number): number => y1 + (x - x1) * slope;
	/** A strip that follows the slope, between two distances below the top edge. */
	const strip = (top: number, bottom: number, a = x1, b = x2): string =>
		`M${n(a)} ${n(at(a) + top)}L${n(b)} ${n(at(b) + top)}V${n(at(b) + bottom)}L${n(a)} ${n(at(a) + bottom)}Z`;

	const girder = height * GIRDER;
	const belt = height - girder;
	const cap = height * 0.12;

	const bays = Math.max(1, Math.round(length / bay));
	const step = run / bays;
	const mullions = range(bays - 1)
		.map((i) => {
			const x = x1 + step * (i + 1);
			return `M${n(x)} ${n(at(x))}v${n(belt)}`;
		})
		.join('');

	// a Warren truss: one diagonal for two bays, up and down
	const panels = Math.max(2, Math.round(bays / 2));
	const panel = run / panels;
	const truss = range(panels)
		.map((i) => {
			const x = x1 + panel * (i + 1);
			return `L${n(x)} ${n(at(x) + (i % 2 ? belt : 0))}`;
		})
		.join('');

	// daylight on the glass: a wide and a narrow band, repeated
	const sheen = range(Math.ceil(length / (height * 2.6)))
		.map((i) => {
			const x = x1 + way * height * (0.7 + i * 2.6);
			const lean = height * 0.42;
			const band = (a: number, w: number): string =>
				`M${n(a + lean)} ${n(at(a + lean))}L${n(a + w + lean)} ${n(at(a + w + lean))}L${n(a + w - lean)} ${n(at(a + w - lean) + belt)}L${n(a - lean)} ${n(at(a - lean) + belt)}Z`;
			return band(x, height * 0.3) + band(x + height * 0.42, height * 0.1);
		})
		.join('');

	const rollerGap = crate * 0.42;
	const rollers = range(Math.floor(length / rollerGap))
		.map((i) => {
			const x = x1 + way * rollerGap * (i + 0.5);
			return `M${n(x)} ${n(at(x) + belt + girder * 0.12)}v${n(girder * 0.42)}`;
		})
		.join('');

	const dx = way * spacing;
	const first = phase ?? x1 + dx / 2;
	// the first crate starts one loop outside the bridge
	const lead = Math.ceil((way * (first - x1)) / spacing) + 1;
	const angle = (Math.atan(slope) * 180) / Math.PI;

	const plate = height * 0.15;
	const collar = (x: number, inward: number): string => {
		const y = at(x + (inward * plate) / 2);
		const gusset = height * 0.34;
		return `M${n(x)} ${n(y - cap * 1.9)}h${n(inward * plate)}V${n(y + height)}l${n(inward * gusset)} ${n(inward * gusset * slope)}L${n(x)} ${n(y + height + gusset)}Z`;
	};
	const bolts = [
		[x1, way],
		[x2, -way],
	]
		.flatMap(([x = 0, inward = 1]) =>
			[0.12, 0.44, 0.76].map((share) => {
				const y = at(x + (inward * plate) / 2) + height * share;
				return `M${n(x + inward * plate * 0.3)} ${n(y)}h${n(inward * plate * 0.4)}`;
			}),
		)
		.join('');

	return (
		<g
			className="span pointer-events-none"
			style={{ '--n': order } as CSSProperties}
		>
			{pylon && (
				<path
					d={trestle(
						pylon.x,
						at(pylon.x) + height,
						pylon.ground,
						height * 0.34,
					)}
					className="fill-none stroke-ink"
					strokeWidth={stroke * 0.5}
				/>
			)}
			<clipPath id={clip}>
				<path d={strip(0, height)} />
			</clipPath>
			<path d={strip(0, height)} className="fill-concrete" />
			<g clipPath={`url(#${clip})`}>
				<path d={sheen} className="fill-plaster" />
				<path
					d={`M${n(x1)} ${n(y1 + belt)}${truss}`}
					className="fill-none stroke-ink"
					strokeWidth={stroke * 0.6}
				/>
				<path d={strip(belt, height)} className="fill-ink" />
				<path
					d={rollers}
					className="fill-none stroke-plaster"
					strokeWidth={stroke * 0.5}
				/>
				<Belt dx={dx} dy={dx * slope} pitch={spacing} crate={crate}>
					{range(lead + Math.ceil(length / spacing) + 1).map((i) => {
						const x = first + dx * (i - lead);
						return (
							<Crate
								key={i}
								x={x}
								y={at(x) + belt}
								size={crate}
								stroke={stroke * 0.6}
								kind={kind}
								angle={angle}
							/>
						);
					})}
				</Belt>
			</g>
			<path
				d={`${mullions}M${n(x1)} ${n(y1 + height * 0.26)}L${n(x2)} ${n(y2 + height * 0.26)}`}
				className="fill-none stroke-ink"
				strokeWidth={stroke * 0.3}
			/>
			<path
				d={strip(0, height)}
				className="fill-none stroke-ink"
				strokeWidth={stroke * 0.6}
			/>
			<path
				d={strip(-cap, 0)}
				className="fill-plaster stroke-ink"
				strokeWidth={stroke * 0.8}
			/>
			<path d={strip(0, height * 0.05)} className="fill-ink" />
			<path d={collar(x1, way) + collar(x2, -way)} className="fill-ink" />
			<path
				d={bolts}
				className="fill-none stroke-plaster"
				strokeWidth={stroke * 0.6}
			/>
		</g>
	);
}
