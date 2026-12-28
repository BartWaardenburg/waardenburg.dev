import type { HallName } from './HallSwitch';

/** A pane of glass, as [floor from the roof, bay]. */
export type Pane = readonly [floor: number, bay: number];

export interface Hall {
	name: HallName;
	/** The Dutch bay label on the plinth. */
	label: string;
	/** The height of the roof above the ground, as an elevation datum. */
	datum: string;
	/** The left edge and the width of the front. */
	x: number;
	width: number;
	/** The width of the side wall that turns away from the viewer. */
	depth: number;
	floors: number;
	bays: number;
	/** The number of mushroom columns behind the glass of one floor. */
	columns: number;
	/** The width of the gantry that carries the roof letters. */
	sign: number;
	/** The floor that the conveyor runs through. */
	belt: number | null;
	/** The panes with the light on in the HTML. */
	lit: readonly Pane[];
}

export interface Elevation {
	width: number;
	height: number;
	ground: number;
	/** The height of one floor. All construction details scale with it. */
	floor: number;
	letters: number;
	stroke: number;
	/** The number of steel casements in one bay. */
	casements: number;
	halls: Readonly<Record<HallName, Hall>>;
	bridge: { height: number; bay: number; starts: readonly [number, number] };
	crate: number;
	/** The distance between two crates before the checks. After them it doubles. */
	spacing: number;
	stair: { cx: number; r: number };
	tearoom: { cx: number; r: number };
	/** The centre of the scan line and of the reject chute in the hall of the checks. */
	gate: number;
	chute: number;
	/** Where the telemetry comes up in that hall, and the label of the reject hopper. */
	outlet: number;
	faults: number;
	/** The radius of the curved glass corner of the runtime hall. */
	corner: number;
	chimney: { cx: number; top: number };
	/** The text size of the labels on the plinth. */
	label: number;
	/** Shows the elevation datums. They need the width of a large screen. */
	datums: boolean;
	className: string;
}

// The left edges of the roofs stand on the text columns of the pillars below.
export const WIDE: Elevation = {
	width: 1344,
	height: 592,
	ground: 524,
	floor: 46,
	letters: 68,
	stroke: 3,
	casements: 3,
	halls: {
		agents: {
			name: 'agents',
			label: 'BLOK 1',
			datum: '+32M',
			x: 8,
			width: 254,
			depth: 74,
			floors: 8,
			bays: 9,
			columns: 5,
			sign: 194,
			belt: null,
			lit: [
				[1, 2],
				[1, 3],
				[2, 6],
				[4, 3],
				[4, 4],
				[6, 7],
				[7, 1],
			],
		},
		checks: {
			name: 'checks',
			label: 'BLOK 2',
			datum: '+20M',
			x: 479,
			width: 226,
			depth: 46,
			floors: 5,
			bays: 9,
			columns: 5,
			sign: 188,
			belt: 1,
			lit: [
				[0, 6],
				[2, 5],
				[2, 6],
				[3, 0],
				[4, 7],
			],
		},
		runtime: {
			name: 'runtime',
			label: 'BLOK 3',
			datum: '+12M',
			x: 927,
			width: 312,
			depth: 26,
			floors: 3,
			bays: 12,
			columns: 7,
			sign: 215,
			belt: 1,
			lit: [
				[0, 2],
				[0, 3],
				[0, 4],
				[0, 9],
			],
		},
	},
	bridge: { height: 46, bay: 14, starts: [308, 728] },
	crate: 22,
	spacing: 46,
	stair: { cx: 264, r: 27 },
	tearoom: { cx: 270, r: 46 },
	gate: 516,
	chute: 553,
	outlet: 676,
	faults: 590,
	corner: 56,
	chimney: { cx: 1262, top: 62 },
	label: 13,
	datums: true,
	className: 'hidden md:block',
};

export const NARROW: Elevation = {
	width: 358,
	height: 330,
	ground: 290,
	floor: 26,
	letters: 21,
	stroke: 1.75,
	casements: 2,
	halls: {
		agents: {
			name: 'agents',
			label: 'BLOK 1',
			datum: '+32M',
			x: 4,
			width: 68,
			depth: 20,
			floors: 8,
			bays: 5,
			columns: 3,
			sign: 60,
			belt: null,
			lit: [
				[1, 1],
				[3, 2],
				[3, 3],
				[6, 0],
			],
		},
		checks: {
			name: 'checks',
			label: 'BLOK 2',
			datum: '+20M',
			x: 137,
			width: 68,
			depth: 15,
			floors: 5,
			bays: 5,
			columns: 3,
			sign: 58,
			belt: 1,
			lit: [
				[0, 3],
				[3, 1],
			],
		},
		runtime: {
			name: 'runtime',
			label: 'BLOK 3',
			datum: '+12M',
			x: 265,
			width: 66,
			depth: 7,
			floors: 3,
			bays: 5,
			columns: 3,
			sign: 67,
			belt: 0,
			lit: [
				[1, 1],
				[1, 2],
			],
		},
	},
	bridge: { height: 24, bay: 7, starts: [85, 213] },
	crate: 10,
	spacing: 22,
	stair: { cx: 72, r: 9 },
	tearoom: { cx: 84, r: 14.5 },
	gate: 160,
	chute: 184,
	outlet: 202,
	faults: 210,
	corner: 17,
	chimney: { cx: 343, top: 62 },
	label: 9,
	datums: false,
	className: 'md:hidden',
};
