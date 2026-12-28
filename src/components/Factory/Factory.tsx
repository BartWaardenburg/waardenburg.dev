'use client';

import { useInView } from 'motion/react';
import {
	useEffect,
	useRef,
	useState,
	type CSSProperties,
	type ReactNode,
} from 'react';

import { usePrefersReducedMotion } from '@/lib/usePrefersReducedMotion';

import { Bridge, GIRDER } from './Bridge';
import { Facade, paneKey, RoofSign } from './Facade';
import { beltLevel, box, range } from './geometry';
import { HALLS, useHallSwitch, type HallName } from './HallSwitch';
import {
	Chimney,
	GlassCorner,
	LoadingDock,
	Penthouse,
	StairDrum,
	Tearoom,
} from './Landmarks';
import { NARROW, WIDE, type Elevation, type Hall, type Pane } from './plans';
import { CheckLine, RuntimeLine } from './ProcessLine';
import { Datums, Plinth } from './Site';

/** The time between two switches of a light in one hall, and the shift per hall. */
const SHIFT_MS = 1900;
const SHIFT_OFFSET_MS = 640;

/** The slope of the first bridge. The second one goes from belt to belt. */
const SLOPE = 0.45;

/**
 * One light goes off and another comes on, so the number of lit panes stays the
 * same. `off` and `on` are random numbers from 0 to 1.
 */
const switchOne = (
	lit: readonly Pane[],
	hall: Hall,
	off: number,
	on: number,
): readonly Pane[] => {
	const taken = new Set(lit.map(paneKey));
	const dark = range(hall.floors)
		.filter((floor) => floor !== hall.belt)
		.flatMap((floor) => range(hall.bays).map((bay): Pane => [floor, bay]))
		.filter((pane) => !taken.has(paneKey(pane)));
	const next = dark[Math.floor(on * dark.length)];
	if (!next) return lit;
	return [...lit.filter((_, i) => i !== Math.floor(off * lit.length)), next];
};

/** The lit panes of a hall. While `working`, the lights switch like a shift at work. */
function useShift(
	hall: Hall,
	index: number,
	working: boolean,
): readonly Pane[] {
	const [lit, setLit] = useState(hall.lit);
	useEffect(() => {
		if (!working) return;
		const timer = window.setInterval(
			() => {
				const off = Math.random();
				const on = Math.random();
				setLit((now) => switchOne(now, hall, off, on));
			},
			SHIFT_MS + index * SHIFT_OFFSET_MS,
		);
		return () => window.clearInterval(timer);
	}, [hall, index, working]);
	return lit;
}

/** The parts of each hall, from the back to the front. */
const BUILD: Readonly<
	Record<HallName, (plan: Elevation, lit: readonly Pane[]) => ReactNode>
> = {
	agents: (plan, lit) => (
		<>
			<Facade plan={plan} hall={plan.halls.agents} lit={lit} />
			<RoofSign plan={plan} hall={plan.halls.agents} />
			<StairDrum plan={plan} />
			<Tearoom plan={plan} />
		</>
	),
	checks: (plan, lit) => (
		<>
			<Penthouse plan={plan} />
			<Facade plan={plan} hall={plan.halls.checks} lit={lit} />
			<RoofSign plan={plan} hall={plan.halls.checks} />
			<CheckLine plan={plan} />
		</>
	),
	runtime: (plan, lit) => (
		<>
			<Chimney plan={plan} />
			<GlassCorner plan={plan} />
			<Facade plan={plan} hall={plan.halls.runtime} lit={lit} side={false} />
			<RoofSign plan={plan} hall={plan.halls.runtime} />
			<RuntimeLine plan={plan} />
			<LoadingDock plan={plan} />
		</>
	),
};

interface HallElevationProps {
	name: HallName;
	plan: Elevation;
	index: number;
	working: boolean;
}

function HallElevation({ name, plan, index, working }: HallElevationProps) {
	const { active, preview, select } = useHallSwitch();
	const hall = plan.halls[name];
	const lit = useShift(hall, index, working);
	const right =
		hall.x +
		hall.width +
		hall.depth +
		(name === 'runtime' ? plan.corner : 0) +
		plan.floor * 0.3;
	return (
		<g
			className="hall cursor-pointer"
			data-hall={name}
			data-on={active === name ? '' : undefined}
			// the hall rises in one step per floor, and two for the roof
			style={{ '--steps': hall.floors + 2, '--n': index } as CSSProperties}
			onPointerEnter={() => preview(name)}
			onClick={() => select(name)}
		>
			{BUILD[name](plan, lit)}
			{/* one solid target from the top of the drawing to the plinth, without holes */}
			<path
				d={box(hall.x - 8, 0, right - hall.x + 8, plan.height)}
				className="fill-transparent"
			/>
		</g>
	);
}

/** The two bridges. They end on the belt of the next hall. */
function Bridges({ plan }: { plan: Elevation }) {
	const { bridge, halls, crate, stroke, spacing, chute, ground } = plan;
	const { height, bay, starts } = bridge;
	const top = (hall: Hall): number =>
		beltLevel(plan, hall) - height * (1 - GIRDER);
	const { checks, runtime } = halls;
	const [first, second] = starts;
	const shared = { height, bay, crate, stroke };
	return (
		<>
			<Bridge
				{...shared}
				from={[first, top(checks) - (checks.x - first) * SLOPE]}
				to={[checks.x, top(checks)]}
				spacing={spacing}
				phase={chute - spacing * Math.ceil((chute - first) / spacing)}
				kind="raw"
				pylon={{ x: first + (checks.x - first) * 0.77, ground }}
			/>
			<Bridge
				{...shared}
				from={[second, top(checks)]}
				to={[runtime.x, top(runtime)]}
				spacing={spacing * 2}
				phase={
					chute +
					spacing +
					spacing * 2 * Math.floor((second - chute - spacing) / (spacing * 2))
				}
				order={1}
				pylon={{ x: (second + runtime.x) / 2 + height * 0.3, ground }}
			/>
		</>
	);
}

/** One drawing of the factory. Its lights switch only while it is on the screen. */
function Plan({ plan }: { plan: Elevation }) {
	const ref = useRef<SVGSVGElement>(null);
	const { preview } = useHallSwitch();
	const reduce = usePrefersReducedMotion();
	const working = useInView(ref) && !reduce;
	return (
		<svg
			ref={ref}
			viewBox={`0 0 ${plan.width} ${plan.height}`}
			aria-hidden
			className={`factory-view h-auto w-full ${plan.className}`}
			// The hall stays on between two halls, so a sweep never goes through "off".
			onPointerLeave={() => preview(null)}
		>
			<Datums plan={plan} />
			<Plinth plan={plan} />
			{HALLS.map((name, i) => (
				<HallElevation
					key={name}
					name={name}
					plan={plan}
					index={i}
					working={working}
				/>
			))}
			<Bridges plan={plan} />
		</svg>
	);
}

/**
 * The thesis as a building: the Van Nelle Fabriek in elevation. Raw crates go from
 * the tower of the agents to the check gate. Rejected crates go down the red chute,
 * and the second bridge carries only what passed. A conduit takes the telemetry of
 * runtime back. A hall is a switch: the pointer or a click turns its lights on, and
 * the `Switchboard` shows its line of the thesis.
 */
export function Factory() {
	return (
		<div
			role="img"
			aria-label="A factory with three glass halls. A conveyor bridge carries crates from the hall of the agents to the hall of the checks. There, a gate sends the faults down a chute, and a second bridge carries the other crates to runtime. A conduit below the ground carries telemetry back."
			data-reveal="factory"
		>
			{[WIDE, NARROW].map((plan) => (
				<Plan key={plan.width} plan={plan} />
			))}
		</div>
	);
}
