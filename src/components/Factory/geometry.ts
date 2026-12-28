import type { Elevation, Hall } from './plans';

/**
 * The eye of the viewer is on the ground. A line at ground level is flat, and a
 * line above it falls as it goes away from the viewer. For that reason the
 * underside of each roof is visible, and no top side is.
 */

/** The height that is left at the far edge of a side wall. */
const FAR = 0.93;
/** The rise of the front of a cylinder of radius 1, at the height of eight floors. */
const BULGE = 0.25;

/** A number for a path: one decimal is sharp enough. */
export const n = (value: number): number => Number(value.toFixed(1));

export const roofOf = (plan: Elevation, hall: Hall): number =>
	plan.ground - hall.floors * plan.floor;

/** The thickness of a roof slab, and its overhang. */
export const slabOf = (plan: Elevation): number => plan.floor * 0.15;

/** The level of the conveyor on the floor that it runs through. */
export const beltLevel = (plan: Elevation, hall: Hall): number =>
	roofOf(plan, hall) + ((hall.belt ?? 0) + 1) * plan.floor - plan.floor * 0.087;

/** The height at the far edge of a side wall, for a height at its near edge. */
export const farY = (plan: Elevation, y: number): number =>
	plan.ground - (plan.ground - y) * FAR;

const bulge = (plan: Elevation, r: number, y: number): number =>
	(BULGE * r * (plan.ground - y)) / (plan.floor * 8);

/** The horizontal line around a cylinder. */
export const ring = (
	plan: Elevation,
	cx: number,
	r: number,
	y: number,
): string => {
	const d = n(bulge(plan, r, y));
	return `M${n(cx - r)} ${n(y + d)}A${n(r)} ${d} 0 0 1 ${n(cx + r)} ${n(y + d)}`;
};

/** The full disc of a cylinder at one height: the underside of a round slab. */
export const disc = (
	plan: Elevation,
	cx: number,
	r: number,
	y: number,
): string => {
	const d = n(bulge(plan, r, y));
	return `${ring(plan, cx, r, y)}A${n(r)} ${d} 0 0 1 ${n(cx - r)} ${n(y + d)}Z`;
};

/** The visible face of a cylinder between two heights. */
export const drum = (
	plan: Elevation,
	cx: number,
	r: number,
	top: number,
	bottom: number,
): string => {
	const d = n(bulge(plan, r, bottom));
	return `${ring(plan, cx, r, top)}V${n(bottom + d)}A${n(r)} ${d} 0 0 0 ${n(cx - r)} ${n(bottom + d)}Z`;
};

/** The vertical lines on a cylinder, at equal angles, so they close up at the edges. */
export const staves = (
	plan: Elevation,
	cx: number,
	r: number,
	top: number,
	bottom: number,
	angles: readonly number[],
): string =>
	angles
		.map((deg) => {
			const a = (deg * Math.PI) / 180;
			const fall = 1 - Math.cos(a);
			const y1 = top + bulge(plan, r, top) * fall;
			const y2 = bottom + bulge(plan, r, bottom) * fall;
			return `M${n(cx + r * Math.sin(a))} ${n(y1)}V${n(y2)}`;
		})
		.join('');

/** The dark side of a cylinder: the part from `deg` to the right edge. */
export const shade = (
	plan: Elevation,
	cx: number,
	r: number,
	top: number,
	bottom: number,
	deg: number,
): string => {
	const a = (deg * Math.PI) / 180;
	const x = n(cx + r * Math.sin(a));
	const d1 = bulge(plan, r, top);
	const d2 = bulge(plan, r, bottom);
	const fall = 1 - Math.cos(a);
	return `M${x} ${n(top + d1 * fall)}A${n(r)} ${n(d1)} 0 0 1 ${n(cx + r)} ${n(top + d1)}V${n(bottom + d2)}A${n(r)} ${n(d2)} 0 0 0 ${x} ${n(bottom + d2 * fall)}Z`;
};

/** A quarter of a cylinder: a facade that turns the corner to the right. */
export const cornerFace = (
	plan: Elevation,
	x: number,
	r: number,
	top: number,
	bottom: number,
): string => {
	const d1 = n(bulge(plan, r, top));
	const d2 = n(bulge(plan, r, bottom));
	return `M${n(x)} ${n(top)}A${n(r)} ${d1} 0 0 1 ${n(x + r)} ${n(top + d1)}V${n(bottom + d2)}A${n(r)} ${d2} 0 0 0 ${n(x)} ${n(bottom)}Z`;
};

/** The height of the edge of that corner, for a height at its start. */
export const cornerY = (plan: Elevation, r: number, y: number): number =>
	y + bulge(plan, r, y);

export const box = (x: number, y: number, w: number, h: number): string =>
	`M${n(x)} ${n(y)}h${n(w)}v${n(h)}h${n(-w)}Z`;

/** A lattice girder: two chords, with diagonals between them. */
export const lattice = (
	x: number,
	y: number,
	width: number,
	height: number,
): string => {
	const count = Math.max(2, Math.round(width / height / 2) * 2);
	const step = width / count;
	const web = Array.from(
		{ length: count },
		(_, i) => `L${n(x + step * (i + 1))} ${n(i % 2 ? y + height : y)}`,
	).join('');
	return `${box(x, y, width, height)}M${n(x)} ${n(y + height)}${web}`;
};

/** The numbers 0 to `count` - 1. */
export const range = (count: number): number[] =>
	Array.from({ length: count }, (_, i) => i);
