'use client';

import { useInView } from 'motion/react';
import {
	useEffect,
	useRef,
	useState,
	useSyncExternalStore,
	type CSSProperties,
} from 'react';

const REDUCE_QUERY = '(prefers-reduced-motion: reduce)';

const subscribeReducedMotion = (onChange: () => void): (() => void) => {
	const mq = window.matchMedia(REDUCE_QUERY);
	mq.addEventListener('change', onChange);
	return () => mq.removeEventListener('change', onChange);
};

const getReducedMotionSnapshot = (): boolean =>
	window.matchMedia(REDUCE_QUERY).matches;

const getReducedMotionServerSnapshot = (): boolean => false;

import { Bridge, type BridgeProps } from './Bridge';
import { HALLS, useHallSwitch } from './HallSwitch';

type Window = readonly [floor: number, bay: number];

interface Hall {
	name: string;
	x: number;
	width: number;
	floors: number;
	bays: number;
	/** The windows with the light on, as [floor from the roof, bay]. */
	lit: readonly Window[];
}

interface Elevation {
	width: number;
	height: number;
	floor: number;
	letters: number;
	stroke: number;
	halls: readonly Hall[];
	bridges: readonly Pick<BridgeProps, 'from' | 'to' | 'spacing'>[];
	bridge: Pick<BridgeProps, 'height' | 'bay' | 'crate'>;
	className: string;
}

/** The share of a floor that is white spandrel. The rest is glass. */
const SPANDREL = 0.34;

// The left edges of the halls stand on the text columns of the pillars below.
const WIDE: Elevation = {
	width: 1344,
	height: 452,
	floor: 43,
	letters: 76,
	stroke: 3,
	halls: [
		{
			name: 'Agents',
			x: 1.5,
			width: 270,
			floors: 8,
			bays: 15,
			lit: [
				[1, 3],
				[1, 4],
				[2, 10],
				[4, 6],
				[4, 7],
				[4, 8],
				[6, 12],
			],
		},
		{
			name: 'Checks',
			x: 473,
			width: 252,
			floors: 5,
			bays: 14,
			lit: [
				[0, 9],
				[2, 2],
				[2, 3],
				[3, 10],
			],
		},
		{
			name: 'Runtime',
			x: 921,
			width: 421.5,
			floors: 3,
			bays: 24,
			lit: [
				[0, 5],
				[0, 6],
				[0, 7],
				[1, 17],
				[2, 11],
				[2, 12],
			],
		},
	],
	bridges: [
		{ from: [271, 178], to: [473, 276], spacing: 46 },
		{ from: [725, 296], to: [921, 352], spacing: 92 },
	],
	bridge: { height: 42, bay: 17, crate: 20 },
	className: 'hidden md:block',
};

const NARROW: Elevation = {
	width: 358,
	height: 214,
	floor: 20,
	letters: 30,
	stroke: 2,
	halls: [
		{
			name: 'Agents',
			x: 1,
			width: 84,
			floors: 8,
			bays: 7,
			lit: [
				[1, 1],
				[3, 4],
				[3, 5],
				[6, 2],
			],
		},
		{
			name: 'Checks',
			x: 131,
			width: 78,
			floors: 5,
			bays: 6,
			lit: [
				[1, 4],
				[3, 1],
			],
		},
		{
			name: 'Runtime',
			x: 257,
			width: 100,
			floors: 3,
			bays: 8,
			lit: [
				[0, 2],
				[2, 5],
				[2, 6],
			],
		},
	],
	bridges: [
		{ from: [85, 86], to: [131, 128], spacing: 20 },
		{ from: [209, 136], to: [257, 164], spacing: 40 },
	],
	bridge: { height: 22, bay: 9, crate: 9 },
	className: 'md:hidden',
};

/** The time between two switches of a light in one hall, and the shift per hall. */
const SHIFT_MS = 1900;
const SHIFT_OFFSET_MS = 640;

interface Lights {
	lit: readonly Window[];
	/** The window that came on last. It flickers like a tube light. */
	fresh: string | null;
}

const keyOf = ([floor, bay]: Window): string => `${floor}-${bay}`;

/**
 * One light goes off and another comes on, so the number of lit windows stays the
 * same. `off` and `on` are random numbers from 0 to 1.
 */
const switchOne = (
	lights: Lights,
	hall: Hall,
	off: number,
	on: number,
): Lights => {
	const lit = lights.lit.filter(
		(_, i) => i !== Math.floor(off * lights.lit.length),
	);
	const taken = new Set(lights.lit.map(keyOf));
	const dark: Window[] = [];
	for (let floor = 0; floor < hall.floors; floor++) {
		for (let bay = 0; bay < hall.bays; bay++) {
			if (!taken.has(keyOf([floor, bay]))) dark.push([floor, bay]);
		}
	}
	const next = dark[Math.floor(on * dark.length)];
	if (!next) return lights;
	return { lit: [...lit, next], fresh: keyOf(next) };
};

/** The lit windows of a hall. While `working`, the lights switch like a shift at work. */
function useShift(hall: Hall, index: number, working: boolean): Lights {
	const [lights, setLights] = useState<Lights>({ lit: hall.lit, fresh: null });
	useEffect(() => {
		if (!working) return;
		const timer = window.setInterval(
			() => {
				const off = Math.random();
				const on = Math.random();
				setLights((now) => switchOne(now, hall, off, on));
			},
			SHIFT_MS + index * SHIFT_OFFSET_MS,
		);
		return () => window.clearInterval(timer);
	}, [hall, index, working]);
	return lights;
}

interface HallElevationProps {
	hall: Hall;
	plan: Elevation;
	index: number;
	working: boolean;
}

function HallElevation({ hall, plan, index, working }: HallElevationProps) {
	const { active, preview, select } = useHallSwitch();
	const name = HALLS[index];
	const on = name !== undefined && active === name;
	const { lit, fresh } = useShift(hall, index, working);

	const { floor, height, stroke, letters } = plan;
	const roof = height - hall.floors * floor;
	const bay = hall.width / hall.bays;
	const glass = floor * (1 - SPANDREL);
	const floors = Array.from(
		{ length: hall.floors },
		(_, i) => roof + i * floor + floor * SPANDREL * 0.6,
	);
	const mullions = floors
		.flatMap((y) => [
			...Array.from(
				{ length: hall.bays - 1 },
				(_, b) =>
					`M${(hall.x + bay * (b + 1)).toFixed(1)} ${y.toFixed(1)}v${glass.toFixed(1)}`,
			),
			`M${hall.x} ${(y + glass * 0.3).toFixed(1)}h${hall.width}`,
		])
		.join('');
	const beam = roof - letters * 0.1;
	return (
		<g
			className="hall cursor-pointer"
			// the hall rises in one step per floor, and two for the roof sign
			style={{ '--steps': hall.floors + 2, '--n': index } as CSSProperties}
			onPointerEnter={() => name && preview(name)}
			onPointerLeave={() => preview(null)}
			onClick={() => name && select(name)}
		>
			<rect
				x={hall.x}
				y={roof}
				width={hall.width}
				height={height - roof}
				className="fill-plaster"
			/>
			{floors.map((y) => (
				<rect
					key={y}
					x={hall.x}
					y={y}
					width={hall.width}
					height={glass}
					className="fill-concrete stroke-ink"
					strokeWidth={stroke * 0.4}
				/>
			))}
			{lit.map((w) => (
				<rect
					key={keyOf(w)}
					x={hall.x + w[1] * bay}
					y={floors[w[0]]}
					width={bay}
					height={glass}
					className={`fill-yellow ${keyOf(w) === fresh ? 'lamp-new' : ''}`}
				/>
			))}
			{/* the hall that is on: the lights come on floor by floor, from the ground up */}
			{on && (
				<g className="flood">
					{floors.map((y, i) => (
						<rect
							key={y}
							x={hall.x}
							y={y}
							width={hall.width}
							height={glass}
							className="fill-yellow"
							style={{ '--k': hall.floors - 1 - i } as CSSProperties}
						/>
					))}
				</g>
			)}
			<path
				d={mullions}
				className="fill-none stroke-ink"
				strokeWidth={stroke * 0.3}
			/>
			<rect
				x={hall.x}
				y={roof}
				width={hall.width}
				height={height - roof}
				className="fill-none stroke-ink"
				strokeWidth={on ? stroke * 1.6 : stroke}
			/>
			{/* the roof sign stands on a beam, on posts */}
			<path
				d={`M${hall.x} ${beam}h${hall.width}M${hall.x + bay} ${beam}V${roof}M${hall.x + hall.width - bay} ${beam}V${roof}`}
				className="fill-none stroke-ink"
				strokeWidth={stroke * 0.6}
			/>
			<text
				x={hall.x}
				y={beam - stroke * 0.3}
				fontSize={letters}
				className="fill-ink font-display font-extrabold tracking-[-0.01em] uppercase"
			>
				{hall.name}
			</text>
		</g>
	);
}

/** One drawing of the factory. Its lights switch only while it is on the screen. */
function Plan({ plan }: { plan: Elevation }) {
	const ref = useRef<SVGSVGElement>(null);
	const reduce = useSyncExternalStore(
		subscribeReducedMotion,
		getReducedMotionSnapshot,
		getReducedMotionServerSnapshot,
	);
	const inView = useInView(ref);
	const working = inView && !reduce;
	return (
		<svg
			ref={ref}
			viewBox={`0 0 ${plan.width} ${plan.height}`}
			aria-hidden
			className={`factory-view h-auto w-full ${plan.className}`}
		>
			{plan.bridges.map((b, i) => (
				<Bridge
					key={b.from[0]}
					{...b}
					{...plan.bridge}
					stroke={plan.stroke}
					order={i}
				/>
			))}
			{plan.halls.map((h, i) => (
				<HallElevation
					key={h.name}
					hall={h}
					plan={plan}
					index={i}
					working={working}
				/>
			))}
		</svg>
	);
}

/**
 * The thesis as a building: three halls of glass and steel, linked by conveyor
 * bridges. The second bridge carries fewer crates, because the checks hold some
 * back. A hall is a switch: the pointer or a click turns its lights on, and the
 * `Switchboard` shows its line of the thesis.
 */
export function Factory() {
	return (
		<div
			role="img"
			aria-label="A factory with three glass halls. Conveyor bridges carry crates from the hall of the agents to the hall of the checks, and from there to runtime."
			data-reveal="factory"
		>
			{[WIDE, NARROW].map((plan) => (
				<Plan key={plan.width} plan={plan} />
			))}
		</div>
	);
}
