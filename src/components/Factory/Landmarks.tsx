import { lampOrder } from './Facade';
import {
	box,
	cornerFace,
	cornerY,
	disc,
	drum,
	farY,
	n,
	range,
	ring,
	roofOf,
	shade,
	slabOf,
	staves,
} from './geometry';
import type { Elevation } from './plans';

interface LandmarkProps {
	plan: Elevation;
}

const STAVES = [-66, -48, -32, -16, 0, 16, 32, 48, 66] as const;
const STAVES_SMALL = [-54, -27, 0, 27, 54] as const;

/** A round slab that is seen from below: a white rim and a dark underside. */
function RoundSlab({
	plan,
	cx,
	r,
	y,
	thickness,
}: LandmarkProps & { cx: number; r: number; y: number; thickness: number }) {
	return (
		<>
			<path d={disc(plan, cx, r, y)} className="fill-ink" />
			<path
				d={drum(plan, cx, r, y - thickness, y)}
				className="fill-plaster stroke-ink"
				strokeWidth={plan.stroke * 0.8}
			/>
		</>
	);
}

/** The glass stair drum on the corner of the tower, with its flights behind the glass. */
export function StairDrum({ plan }: LandmarkProps) {
	const { floor, ground, stroke, stair } = plan;
	const { cx, r } = stair;
	const hall = plan.halls.agents;
	const roof = roofOf(plan, hall);
	const top = roof - floor * 0.38;
	const inner = r * 0.74;
	const flights = range(hall.floors)
		.map((i) => {
			const y = ground - i * floor;
			return `L${n(cx + inner)} ${n(y - floor / 2)}L${n(cx - inner)} ${n(y - floor)}`;
		})
		.join('');
	return (
		<>
			<path d={drum(plan, cx, r, top, ground)} className="fill-plaster" />
			<path
				d={drum(plan, cx, r, top, ground)}
				className="flood fill-yellow"
				style={lampOrder(hall.floors)}
			/>
			<path
				d={shade(plan, cx, r, top, ground, 38)}
				className="fill-ink [fill-opacity:0.22]"
			/>
			<path
				d={`M${n(cx - inner)} ${ground}${flights}`}
				className="fill-none stroke-ink"
				strokeWidth={stroke * 0.75}
				strokeLinejoin="bevel"
			/>
			<path
				d={staves(
					plan,
					cx,
					r,
					top,
					ground,
					plan.datums ? [-60, -36, -12, 12, 36, 60] : [-36, 0, 36],
				)}
				className="fill-none stroke-ink"
				strokeWidth={stroke * 0.27}
			/>
			<path
				d={range(hall.floors)
					.map((i) => ring(plan, cx, r, roof + i * floor))
					.join('')}
				className="fill-none stroke-ink"
				strokeWidth={stroke * 0.6}
			/>
			<path
				d={drum(plan, cx, r, top, ground)}
				className="fill-none stroke-ink"
				strokeWidth={stroke}
			/>
			<RoundSlab
				plan={plan}
				cx={cx}
				r={r * 1.12}
				y={top}
				thickness={slabOf(plan) * 0.8}
			/>
		</>
	);
}

/** De Theekamer: the round glass tearoom on the roof of the tower. */
export function Tearoom({ plan }: LandmarkProps) {
	const { floor, stroke, tearoom } = plan;
	const { cx, r } = tearoom;
	const hall = plan.halls.agents;
	const roof = roofOf(plan, hall);
	const deck = roof - floor * 1.25;
	const eaves = deck - floor * 0.82;
	const slab = slabOf(plan);
	const angles = plan.datums ? STAVES : STAVES_SMALL;
	const mast = eaves - slab;
	return (
		<>
			{/* the core with the stair, in the shadow of the deck */}
			<path
				d={drum(plan, cx, r * 0.36, deck, roof - floor * 0.42)}
				className="fill-plaster stroke-ink"
				strokeWidth={stroke * 0.8}
			/>
			<path
				d={shade(plan, cx, r * 0.36, deck, roof - floor * 0.42, 10)}
				className="fill-ink"
			/>
			<RoundSlab plan={plan} cx={cx} r={r * 1.06} y={deck} thickness={slab} />
			<path d={disc(plan, cx, r * 1.24, eaves)} className="fill-ink" />
			<path
				d={drum(plan, cx, r, eaves, deck - slab)}
				className="fill-concrete"
			/>
			<path
				d={drum(plan, cx, r, eaves, deck - slab)}
				className="flood fill-yellow"
				style={lampOrder(hall.floors + 2)}
			/>
			<path
				d={shade(plan, cx, r, eaves, deck - slab, 40)}
				className="fill-ink [fill-opacity:0.22]"
			/>
			<path
				d={staves(plan, cx, r, eaves, deck - slab, angles)}
				className="fill-none stroke-ink"
				strokeWidth={stroke * 0.4}
			/>
			<path
				d={ring(plan, cx, r, deck - slab - floor * 0.2)}
				className="fill-none stroke-ink"
				strokeWidth={stroke * 0.5}
			/>
			<path
				d={drum(plan, cx, r, eaves, deck - slab)}
				className="fill-none stroke-ink"
				strokeWidth={stroke * 0.8}
			/>
			<path
				d={drum(plan, cx, r * 1.24, eaves - slab, eaves)}
				className="fill-plaster stroke-ink"
				strokeWidth={stroke * 0.9}
			/>
			<path
				d={`M${n(cx)} ${n(mast)}v${n(-floor * 0.62)}`}
				className="fill-none stroke-ink"
				strokeWidth={stroke * 0.6}
			/>
			<path
				d={`M${n(cx)} ${n(mast - floor * 0.62)}h${n(floor * 0.42)}v${n(floor * 0.22)}h${n(-floor * 0.42)}Z`}
				className="fill-yellow stroke-ink"
				strokeWidth={stroke * 0.5}
			/>
		</>
	);
}

/** The stair penthouse on the roof of the hall of the checks. */
export function Penthouse({ plan }: LandmarkProps) {
	const hall = plan.halls.checks;
	const { floor, stroke } = plan;
	const roof = roofOf(plan, hall) - slabOf(plan) * 0.6;
	const w = hall.depth * 0.62;
	const x = hall.x + hall.width - w * 0.35;
	const h = floor * 0.72;
	const far = x + w * 1.5;
	return (
		<>
			<path
				d={`M${n(x + w)} ${n(roof - h)}L${n(far)} ${n(roof - h * 0.9)}V${n(roof + floor * 0.25)}H${n(x + w)}Z`}
				className="fill-ink"
			/>
			<path
				d={box(x, roof - h, w, h)}
				className="fill-plaster stroke-ink"
				strokeWidth={stroke * 0.8}
			/>
			<path
				d={box(x + w * 0.24, roof - h * 0.66, w * 0.52, h * 0.66)}
				className="fill-ink"
			/>
			<path
				d={box(x - w * 0.1, roof - h - floor * 0.1, w * 1.25, floor * 0.1)}
				className="fill-plaster stroke-ink"
				strokeWidth={stroke * 0.6}
			/>
		</>
	);
}

/** The slender chimney of the boiler house, with the telemetry mast on top. */
export function Chimney({ plan }: LandmarkProps) {
	const { floor, stroke, chimney } = plan;
	const { cx, top } = chimney;
	const foot = roofOf(plan, plan.halls.runtime) + floor * 0.3;
	const wTop = floor * 0.2;
	const wFoot = floor * 0.33;
	const half = (y: number): number =>
		wTop + ((wFoot - wTop) * (y - top)) / (foot - top);
	const collar = (y: number, h: number, grow: number): string =>
		box(cx - half(y) * grow, y, half(y) * 2 * grow, h);
	const mast = top - floor * 0.95;
	return (
		<>
			<path
				d={`M${n(cx)} ${n(top)}V${n(mast)}M${n(cx - floor * 0.2)} ${n(mast + floor * 0.22)}h${n(floor * 0.4)}M${n(cx - floor * 0.13)} ${n(mast + floor * 0.42)}h${n(floor * 0.26)}`}
				className="fill-none stroke-ink"
				strokeWidth={stroke * 0.6}
			/>
			<path
				d={`M${n(cx - wTop)} ${n(top)}H${n(cx + wTop)}L${n(cx + wFoot)} ${n(foot)}H${n(cx - wFoot)}Z`}
				className="fill-plaster stroke-ink"
				strokeWidth={stroke}
				strokeLinejoin="miter"
			/>
			<path
				d={`M${n(cx + wTop * 0.25)} ${n(top)}H${n(cx + wTop)}L${n(cx + wFoot)} ${n(foot)}H${n(cx + wFoot * 0.25)}Z`}
				className="fill-ink"
			/>
			<path
				d={
					collar(top + floor * 0.3, floor * 0.34, 1) +
					collar(top + floor * 0.86, floor * 0.12, 1)
				}
				className="fill-ink"
			/>
			<path
				d={collar(top - floor * 0.1, floor * 0.14, 1.35)}
				className="fill-plaster stroke-ink"
				strokeWidth={stroke * 0.7}
			/>
			<path
				d={box(
					cx - floor * 0.08,
					mast - floor * 0.08,
					floor * 0.16,
					floor * 0.16,
				)}
				className="fill-yellow stroke-ink"
				strokeWidth={stroke * 0.5}
			/>
		</>
	);
}

/** The curved glass corner of the runtime hall, and the dark wall behind it. */
export function GlassCorner({ plan }: LandmarkProps) {
	const { floor, ground, stroke, corner: r } = plan;
	const hall = plan.halls.runtime;
	const roof = roofOf(plan, hall);
	const slab = slabOf(plan);
	const x = hall.x + hall.width;
	const edge = x + r;
	const back = edge + hall.depth;
	const edgeTop = cornerY(plan, r, roof);
	const bands = range(hall.floors).map((i) => {
		const top = roof + (i + 0.26) * floor;
		return cornerFace(plan, x, r, top, top + floor * 0.66);
	});
	const angles = plan.datums ? [12, 25, 38, 51, 65] : [22, 48];
	return (
		<>
			<path
				d={`M${n(edge)} ${n(edgeTop - slab)}L${n(back)} ${n(farY(plan, edgeTop - slab))}V${ground}H${n(edge)}Z`}
				className="fill-ink"
			/>
			<path d={cornerFace(plan, x, r, roof, ground)} className="fill-plaster" />
			<path d={bands.join('')} className="fill-concrete" />
			{bands.map((d, i) => (
				<path
					key={d}
					d={d}
					className="flood fill-yellow"
					style={lampOrder(hall.floors - i)}
				/>
			))}
			{/* the shadow follows the curve: the last part turns away from the light */}
			<path
				d={shade(plan, x, r, roof, ground, 42)}
				className="fill-ink [fill-opacity:0.25]"
			/>
			<path
				d={staves(plan, x, r, roof, ground, angles)}
				className="fill-none stroke-ink"
				strokeWidth={stroke * 0.27}
			/>
			<path
				d={bands.join('')}
				className="fill-none stroke-ink"
				strokeWidth={stroke * 0.45}
			/>
			<path
				d={cornerFace(plan, x, r, roof, ground)}
				className="fill-none stroke-ink"
				strokeWidth={stroke}
			/>
			<path
				d={cornerFace(plan, x, r, roof, roof + slab * 0.75)}
				className="fill-ink"
			/>
			<path
				d={cornerFace(plan, x, r + slab * 0.8, roof - slab, roof)}
				className="fill-plaster stroke-ink"
				strokeWidth={stroke * 0.9}
			/>
		</>
	);
}

/** The loading dock: doors in shadow below a cantilevered canopy, and crates to go. */
export function LoadingDock({ plan }: LandmarkProps) {
	const { floor, ground, stroke } = plan;
	const hall = plan.halls.runtime;
	const from = hall.x + hall.width * 0.1;
	const width = hall.width * 0.62;
	const doors = plan.datums ? 4 : 2;
	const pitch = width / doors;
	const canopy = ground - floor * 0.86;
	const head = canopy + floor * 0.16;
	return (
		<>
			<path
				d={box(from, canopy, width, ground - canopy)}
				className="fill-plaster"
			/>
			{range(doors).map((i) => (
				<path
					key={i}
					d={box(from + pitch * (i + 0.12), head, pitch * 0.76, ground - head)}
					className="fill-ink"
				/>
			))}
			<path
				d={range(doors)
					.flatMap((i) =>
						[0.3, 0.44, 0.58].map(
							(share) =>
								`M${n(from + pitch * (i + 0.12))} ${n(canopy + floor * share)}h${n(pitch * 0.76)}`,
						),
					)
					.join('')}
				className="fill-none stroke-concrete [stroke-opacity:0.45]"
				strokeWidth={stroke * 0.27}
			/>
			<path
				d={`M${n(from - floor * 0.3)} ${n(canopy)}H${n(from + width + floor * 0.3)}L${n(from + width)} ${n(head + floor * 0.08)}H${n(from)}Z`}
				className="fill-ink"
			/>
			<path
				d={box(
					from - floor * 0.3,
					canopy - floor * 0.12,
					width + floor * 0.6,
					floor * 0.12,
				)}
				className="fill-plaster stroke-ink"
				strokeWidth={stroke * 0.8}
			/>
		</>
	);
}
