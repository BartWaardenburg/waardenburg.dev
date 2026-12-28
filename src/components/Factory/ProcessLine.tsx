import { useId } from 'react';

import { Belt } from './Belt';
import { Crate } from './Crate';
import { beltLevel, box, n, range, roofOf } from './geometry';
import type { Elevation, Hall } from './plans';

/** The hall floor that is cut open, so the conveyor inside it is visible. */
const openFloor = (
	plan: Elevation,
	hall: Hall,
): { top: number; height: number } => ({
	top: roofOf(plan, hall) + (hall.belt ?? 0) * plan.floor + plan.floor * 0.12,
	height: plan.floor * 0.88,
});

const rollers = (
	from: number,
	to: number,
	y: number,
	gap: number,
	size: number,
): string =>
	range(Math.floor((to - from) / gap))
		.map((i) => `M${n(from + gap * (i + 0.5))} ${n(y)}v${n(size)}`)
		.join('');

/**
 * The check gate in the second hall. The crates of the agents come in on the left.
 * The scan line gives each crate its answer: every second crate goes on in yellow,
 * and the others turn red and go down the glass chute to the hopper. All belts have
 * the same speed and phase, so one crate goes from belt to belt without a jump.
 */
export function CheckLine({ plan }: { plan: Elevation }) {
	const id = useId();
	const { floor, ground, stroke, crate, spacing, gate, chute, label } = plan;
	const hall = plan.halls.checks;
	const { top, height } = openFloor(plan, hall);
	const belt = beltLevel(plan, hall);
	const right = hall.x + hall.width;
	const wide = spacing * 2;
	const line = stroke * 0.6;

	const half = crate * 0.68;
	const pit = ground + floor * 0.72;
	const hopper = crate * 1.15;
	const frame = crate * 0.74;
	const frameTop = top + floor * 0.09;

	// at the start of the loop, a rejected crate is one loop before the chute
	const incoming = range(Math.ceil((gate - hall.x) / spacing) + 3).map(
		(i) => chute - spacing * (i + 1),
	);
	const passed = range(Math.ceil((right - gate) / wide) + 2).map(
		(i) => chute - spacing + wide * (i - 0),
	);
	return (
		<>
			<clipPath id={`${id}in`}>
				<path d={box(hall.x, top, gate - hall.x, height)} />
			</clipPath>
			<clipPath id={`${id}out`}>
				<path d={box(gate, top, right - gate, height)} />
			</clipPath>
			<clipPath id={`${id}down`}>
				<path d={box(chute - half, top, half * 2, pit - crate * 0.4 - top)} />
			</clipPath>

			<path d={box(hall.x, top, hall.width, height)} className="fill-ink" />
			{/* the ceiling lights of the line */}
			<path
				d={range(4)
					.map(
						(i) =>
							`M${n(chute + half * 1.6 + ((right - chute - half * 2.4) / 4) * i)} ${n(top + floor * 0.13)}h${n((right - chute) / 7)}`,
					)
					.join('')}
				className="fill-none stroke-plaster"
				strokeWidth={stroke * 0.6}
			/>
			<path
				d={box(hall.x, belt, hall.width, stroke * 0.5)}
				className="fill-concrete"
			/>
			<path
				d={rollers(hall.x, right, belt, crate * 0.42, floor * 0.06)}
				className="fill-none stroke-concrete"
				strokeWidth={stroke * 0.4}
			/>

			{/* the chute goes down through the front to the hopper below the ground */}
			<path
				d={`M${n(chute - half)} ${n(belt)}V${n(ground)}H${n(chute - hopper)}V${n(pit - floor * 0.2)}L${n(chute - hopper * 0.7)} ${n(pit)}H${n(chute + hopper * 0.7)}L${n(chute + hopper)} ${n(pit - floor * 0.2)}V${n(ground)}H${n(chute + half)}V${n(belt)}Z`}
				className="fill-ink stroke-ink"
				strokeWidth={stroke * 2.6}
			/>
			<path
				d={`M${n(chute - half)} ${n(belt)}V${n(ground)}H${n(chute - hopper)}V${n(pit - floor * 0.2)}L${n(chute - hopper * 0.7)} ${n(pit)}H${n(chute + hopper * 0.7)}L${n(chute + hopper)} ${n(pit - floor * 0.2)}V${n(ground)}H${n(chute + half)}V${n(belt)}`}
				className="fill-ink stroke-plaster"
				strokeWidth={stroke * 0.8}
			/>
			<path
				d={range(hall.floors - (hall.belt ?? 0) - 1)
					.map((i) => {
						const y = belt + floor * (i + 0.75);
						return `M${n(chute - half)} ${n(y)}l${n(half * 0.7)} ${n(-half * 0.7)}M${n(chute + half * 0.2)} ${n(y + half * 0.8)}L${n(chute + half)} ${n(y)}`;
					})
					.join('')}
				className="fill-none stroke-plaster [stroke-opacity:0.6]"
				strokeWidth={stroke * 0.25}
			/>

			<g clipPath={`url(#${id}in)`}>
				<Belt dx={spacing} dy={0} pitch={spacing} crate={crate}>
					{incoming.map((x) => (
						<Crate
							key={x}
							x={x}
							y={belt}
							size={crate}
							stroke={line}
							kind="raw"
						/>
					))}
				</Belt>
			</g>
			<g clipPath={`url(#${id}out)`}>
				<Belt dx={wide} dy={0} pitch={wide} crate={crate}>
					{[chute - spacing * 3, ...passed].map((x) => (
						<Crate
							key={x}
							x={x}
							y={belt}
							size={crate}
							stroke={line}
							kind="checked"
						/>
					))}
					<Crate
						x={chute - wide}
						y={belt}
						size={crate}
						stroke={line}
						kind="fault"
					/>
				</Belt>
			</g>
			<g clipPath={`url(#${id}down)`}>
				<Belt dx={0} dy={wide} pitch={wide} crate={crate}>
					{range(3).map((i) => (
						<Crate
							key={i}
							x={chute}
							y={belt + wide * i}
							size={crate}
							stroke={line}
							kind="fault"
						/>
					))}
				</Belt>
			</g>
			{[-0.62, 0.62, 0].map((shift) => (
				<Crate
					key={shift}
					x={chute + crate * shift}
					y={pit - stroke * 0.6}
					size={crate * 0.62}
					stroke={line}
					kind="fault"
				/>
			))}

			{/* the inspection frame and its scan line */}
			<path
				d={`M${n(gate - frame)} ${n(belt)}V${n(frameTop)}H${n(gate + frame)}V${n(belt)}`}
				className="fill-none stroke-yellow"
				strokeWidth={stroke * 1.25}
			/>
			<path
				d={`M${n(gate)} ${n(frameTop)}V${n(belt)}`}
				className="fill-none stroke-yellow"
				strokeWidth={stroke * 0.5}
			/>
			<path
				d={box(hall.x, top, hall.width, height)}
				className="fill-none stroke-ink"
				strokeWidth={stroke}
			/>
			<text
				x={plan.faults}
				y={n(ground + label * 1.75)}
				fontSize={label}
				className="fill-ink font-mono font-semibold"
			>
				FAULTS
			</text>
		</>
	);
}

/** The bright floor of the runtime hall: the checked crates run at a steady pace. */
export function RuntimeLine({ plan }: { plan: Elevation }) {
	const clip = useId();
	const { floor, stroke, crate, spacing, chute } = plan;
	const hall = plan.halls.runtime;
	const { top, height } = openFloor(plan, hall);
	const belt = beltLevel(plan, hall);
	const wide = spacing * 2;
	// the same phase as the belt behind the scan line
	const phase = chute - spacing;
	const first = phase + wide * Math.floor((hall.x - phase) / wide - 1);
	const pitch = hall.width / hall.columns;
	return (
		<>
			<clipPath id={clip}>
				<path d={box(hall.x, top, hall.width, height)} />
			</clipPath>
			<path d={box(hall.x, top, hall.width, height)} className="fill-plaster" />
			<path
				d={range(hall.columns)
					.map((i) => {
						const cx = hall.x + pitch * (i + 0.5);
						return `M${n(cx - floor * 0.07)} ${n(belt)}V${n(top + floor * 0.34)}L${n(cx - floor * 0.27)} ${n(top + floor * 0.12)}V${n(top)}H${n(cx + floor * 0.27)}V${n(top + floor * 0.12)}L${n(cx + floor * 0.07)} ${n(top + floor * 0.34)}V${n(belt)}Z`;
					})
					.join('')}
				className="fill-concrete stroke-ink"
				strokeWidth={stroke * 0.27}
			/>
			<path
				d={box(hall.x, belt, hall.width, top + height - belt)}
				className="fill-ink"
			/>
			<path
				d={rollers(
					hall.x,
					hall.x + hall.width,
					belt + floor * 0.02,
					crate * 0.42,
					floor * 0.05,
				)}
				className="fill-none stroke-plaster"
				strokeWidth={stroke * 0.4}
			/>
			<g clipPath={`url(#${clip})`}>
				<Belt dx={wide} dy={0} pitch={wide} crate={crate}>
					{range(Math.ceil(hall.width / wide) + 3).map((i) => (
						<Crate
							key={i}
							x={first + wide * i}
							y={belt}
							size={crate}
							stroke={stroke * 0.6}
							kind="checked"
						/>
					))}
				</Belt>
			</g>
			<path
				d={box(hall.x, top, hall.width, height)}
				className="fill-none stroke-ink"
				strokeWidth={stroke * 0.8}
			/>
		</>
	);
}
