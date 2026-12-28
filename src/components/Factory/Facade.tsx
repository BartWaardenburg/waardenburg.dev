import { useId, type CSSProperties } from 'react';

import { box, farY, lattice, n, range, roofOf, slabOf } from './geometry';
import type { Elevation, Hall, Pane } from './plans';

interface FacadeProps {
	plan: Elevation;
	hall: Hall;
	lit: readonly Pane[];
	/** Without a side wall, another part closes the facade on the right. */
	side?: boolean;
}

/** The glass of one floor: its top edge, below the spandrel, and its height. */
const GLASS_TOP = 0.26;
const GLASS = 0.66;

export const paneKey = ([floor, bay]: Pane): string => `${floor}-${bay}`;

/** The style that sets the place of a light in the order from the ground up. */
export const lampOrder = (k: number): CSSProperties =>
	({ '--k': k }) as CSSProperties;

/** The octagonal mushroom columns of one floor, with a flared capital. */
const mushrooms = (
	hall: Hall,
	floor: number,
	top: number,
	height: number,
): string => {
	const shaft = floor * 0.07;
	const capital = floor * 0.25;
	const pitch = hall.width / hall.columns;
	return range(hall.columns)
		.map((i) => {
			const cx = hall.x + pitch * (i + 0.5);
			return `M${n(cx - shaft)} ${n(top + height)}V${n(top + height * 0.46)}L${n(cx - capital)} ${n(top + height * 0.16)}V${n(top)}H${n(cx + capital)}V${n(top + height * 0.16)}L${n(cx + shaft)} ${n(top + height * 0.46)}V${n(top + height)}Z`;
		})
		.join('');
};

/**
 * One hall in glass, steel and white concrete: the front with its ribbon windows,
 * the dark side wall, and the roof slab with its shadow. The lights are always in
 * the drawing. Only their opacity changes, so each change can turn back halfway.
 */
export function Facade({ plan, hall, lit, side = true }: FacadeProps) {
	const clip = useId();
	const { floor, ground, stroke, casements } = plan;
	const { x, width, depth } = hall;
	const roof = roofOf(plan, hall);
	const right = x + width;
	const back = right + depth;
	const slab = slabOf(plan);
	const glass = floor * GLASS;
	const bay = width / hall.bays;

	/** A strip of the side wall, between two heights of its near edge. */
	const wall = (top: number, bottom: number): string =>
		`M${n(right)} ${n(top)}L${n(back)} ${n(farY(plan, top))}V${n(farY(plan, bottom))}L${n(right)} ${n(bottom)}Z`;

	const floors = range(hall.floors)
		.map((i) => ({ i, top: roof + (i + GLASS_TOP) * floor }))
		.filter(({ i }) => i !== hall.belt);
	const ribbons = floors.map(({ top }) => box(x, top, width, glass)).join('');
	const sideRibbons = range(hall.floors).map((i) => {
		const top = roof + (i + GLASS_TOP) * floor;
		return wall(top, top + glass);
	});
	const casement = bay / casements;
	const steel = floors
		.map(
			({ top }) =>
				range(hall.bays * casements - 1)
					.map((i) => `M${n(x + casement * (i + 1))} ${n(top)}v${n(glass)}`)
					.join('') + `M${n(x)} ${n(top + glass * 0.36)}h${n(width)}`,
		)
		.join('');
	const sideSteel = [0.25, 0.48, 0.69, 0.86]
		.map((share) => {
			const top = roof + (farY(plan, roof) - roof) * share;
			return `M${n(right + depth * share)} ${n(top)}V${ground}`;
		})
		.join('');
	const lean = (ground - roof) * 0.5;
	const sheen = [
		[0.42, 0.16],
		[0.64, 0.05],
	]
		.map(
			([start = 0, w = 0]) =>
				`M${n(x + width * start + lean)} ${n(roof)}h${n(width * w)}L${n(x + width * (start + w))} ${ground}h${n(-width * w)}Z`,
		)
		.join('');
	const litKeys = new Set(lit.map(paneKey));

	return (
		<>
			{side && (
				<>
					<path d={wall(roof, ground)} className="fill-ink" />
					<path
						d={sideRibbons.join('')}
						className="fill-concrete [fill-opacity:0.3]"
					/>
				</>
			)}
			<path d={box(x, roof, width, ground - roof)} className="fill-plaster" />
			<clipPath id={clip}>
				<path d={ribbons} />
			</clipPath>
			<path d={ribbons} className="fill-concrete" />
			<path d={sheen} clipPath={`url(#${clip})`} className="fill-plaster" />
			{floors.map(({ i, top }) =>
				range(hall.bays).map((b) => (
					<path
						key={paneKey([i, b])}
						d={box(x + b * bay, top, bay, glass)}
						data-lit={litKeys.has(paneKey([i, b])) ? '' : undefined}
						className="shift-lamp fill-yellow"
					/>
				)),
			)}
			{range(hall.floors).map((i) => (
				<path
					key={i}
					d={
						(i === hall.belt
							? ''
							: box(x, roof + (i + GLASS_TOP) * floor, width, glass)) +
						(side ? (sideRibbons[i] ?? '') : '')
					}
					className="flood fill-yellow"
					style={lampOrder(hall.floors - 1 - i)}
				/>
			))}
			<path
				d={floors.map(({ top }) => mushrooms(hall, floor, top, glass)).join('')}
				className="fill-ink [fill-opacity:0.3]"
			/>
			{/* the shadow of each floor slab on the glass below it */}
			<path
				d={floors.map(({ top }) => box(x, top, width, floor * 0.055)).join('')}
				className="fill-ink"
			/>
			<path
				d={steel}
				className="fill-none stroke-ink"
				strokeWidth={stroke * 0.27}
			/>
			<path
				d={floors
					.map(({ top }) => `M${n(x)} ${n(top + glass)}h${n(width)}`)
					.join('')}
				className="fill-none stroke-ink"
				strokeWidth={stroke * 0.5}
			/>
			{side && (
				<path
					d={sideSteel}
					className="fill-none stroke-ink"
					strokeWidth={stroke * 0.5}
				/>
			)}
			<path
				d={box(x, roof, width, ground - roof)}
				className="fill-none stroke-ink"
				strokeWidth={stroke}
			/>
			{/* the roof slab, and the shadow below its overhang */}
			<path d={box(x, roof, width, slab * 0.75)} className="fill-ink" />
			{side && (
				<path
					d={`M${n(right + slab * 0.8)} ${n(roof - slab)}L${n(back + slab * 0.5)} ${n(farY(plan, roof - slab))}V${n(farY(plan, roof))}L${n(right + slab * 0.8)} ${n(roof)}Z`}
					className="fill-concrete stroke-ink"
					strokeWidth={stroke * 0.7}
				/>
			)}
			<path
				d={box(x - slab * 0.8, roof - slab, width + slab * 1.6, slab)}
				className="fill-plaster stroke-ink"
				strokeWidth={stroke * 0.9}
			/>
		</>
	);
}

/** The roof letters on their gantry: posts, a lattice girder and a braced frame. */
export function RoofSign({ plan, hall }: { plan: Elevation; hall: Hall }) {
	const { floor, letters, stroke } = plan;
	const { x, sign } = hall;
	const deck = roofOf(plan, hall) - slabOf(plan);
	const post = floor * 0.15;
	const girder = floor * 0.22;
	const foot = deck - post - girder;
	const caps = letters * 0.7;
	const frame = foot - caps * 1.06;
	const panels = Math.round(sign / (caps * 0.75));
	const pitch = sign / panels;
	const braces = range(panels)
		.map((i) => {
			const a = x + pitch * i;
			return `M${n(a)} ${n(foot)}V${n(frame)}L${n(a + pitch)} ${n(foot)}M${n(a + pitch)} ${n(frame)}L${n(a)} ${n(foot)}`;
		})
		.join('');
	return (
		<>
			<path
				d={box(x, frame, sign, foot - frame)}
				className="flood fill-yellow"
				style={lampOrder(hall.floors)}
			/>
			<path
				d={`${braces}M${n(x + sign)} ${n(foot)}V${n(frame)}H${n(x)}`}
				className="fill-none stroke-ink"
				strokeWidth={stroke * 0.22}
			/>
			<path
				d={range(panels + 1)
					.map((i) => `M${n(x + pitch * i)} ${n(deck)}v${n(-post)}`)
					.join('')}
				className="fill-none stroke-ink"
				strokeWidth={stroke * 0.8}
			/>
			<path
				d={lattice(x, foot, sign, girder)}
				className="fill-none stroke-ink"
				strokeWidth={stroke * 0.5}
			/>
			<text
				x={x}
				y={n(foot - stroke * 0.3)}
				fontSize={letters}
				className="fill-ink font-display font-extrabold tracking-[-0.01em] uppercase"
			>
				{hall.name}
			</text>
		</>
	);
}
