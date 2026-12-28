import { useId } from 'react';

import { Belt } from './Belt';
import { box, n, range, roofOf } from './geometry';
import { HALLS } from './HallSwitch';
import type { Elevation } from './plans';

/** The height datums of an elevation drawing: a thin line per roof, and its value. */
export function Datums({ plan }: { plan: Elevation }) {
	const { ground, width, stroke, label } = plan;
	const { agents, checks, runtime } = plan.halls;
	const marks = [
		{ hall: agents, x: agents.x + agents.width + agents.depth + 30 },
		{ hall: checks, x: checks.x - 62 },
		{ hall: runtime, x: runtime.x - 62 },
	].map(({ hall, x }) => ({ text: hall.datum, x, y: roofOf(plan, hall) }));
	return (
		<g className="pointer-events-none">
			<path
				d={marks.map(({ y }) => `M0 ${n(y)}H${width}`).join('')}
				className="fill-none stroke-ink [stroke-opacity:0.4]"
				strokeWidth={stroke * 0.22}
				strokeDasharray={`${label} ${label * 0.35} ${label * 0.15} ${label * 0.35}`}
			/>
			{plan.datums && (
				<g className="max-lg:hidden">
					{[
						...marks,
						{
							text: '0.00 NAP',
							x: agents.x + agents.width + agents.depth + 14,
							y: ground,
						},
					].map(({ text, x, y }) => (
						<g key={text}>
							<path d={`M${n(x)} ${n(y)}l-5 -8h10Z`} className="fill-ink" />
							<text
								x={n(x + 10)}
								y={n(y - 5)}
								fontSize={label * 0.9}
								className="fill-ink font-mono font-semibold"
							>
								{text}
							</text>
						</g>
					))}
				</g>
			)}
		</g>
	);
}

/**
 * The plinth below the three halls. A conduit runs through it and carries the
 * telemetry of the runtime hall back to the checks and the agents.
 */
export function Plinth({ plan }: { plan: Elevation }) {
	const clip = useId();
	const { ground, height, width, stroke, label, floor, crate } = plan;
	const { agents, runtime } = plan.halls;
	const pipe = floor * 0.17;
	const y = height - floor * 0.36;
	const source = runtime.x + runtime.width * 0.8;
	const outlets = [plan.outlet, agents.x + agents.width * 0.62];
	const end = outlets[1] ?? 0;
	const pulse = crate * 2.2;
	const riser = (x: number): string =>
		box(x - pipe / 2, ground, pipe, y - ground + pipe / 2);
	return (
		<g className="pointer-events-none">
			<path
				d={box(0, ground, width, height - ground)}
				className="fill-concrete"
			/>
			<path
				d={
					box(end - pipe / 2, y - pipe / 2, source - end + pipe, pipe) +
					riser(source) +
					outlets.map(riser).join('')
				}
				className="fill-ink"
			/>
			<path
				d={outlets
					.map(
						(x) =>
							`M${n(x)} ${n(ground + stroke)}l${n(pipe * 1.2)} ${n(pipe * 1.5)}h${n(-pipe * 2.4)}Z`,
					)
					.join('')}
				className="fill-ink"
			/>
			<clipPath id={clip}>
				<path d={box(end, y - pipe / 2, source - end, pipe)} />
			</clipPath>
			<g clipPath={`url(#${clip})`}>
				<Belt dx={-pulse} dy={0} pitch={pulse} crate={crate}>
					<path
						d={range(Math.ceil((source - end) / pulse) + 2)
							.map((i) => `M${n(end + pulse * i)} ${n(y)}h${n(crate * 0.5)}`)
							.join('')}
						className="fill-none stroke-yellow"
						strokeWidth={pipe * 0.42}
					/>
				</Belt>
			</g>
			<path
				d={`M0 ${n(ground)}H${width}`}
				className="fill-none stroke-ink"
				strokeWidth={stroke * 1.2}
			/>
			{HALLS.map((name) => {
				const hall = plan.halls[name];
				return (
					<text
						key={name}
						x={n(hall.x - floor * 0.12)}
						y={n(ground + label * 1.75)}
						fontSize={label}
						className="fill-ink font-mono font-semibold"
					>
						{hall.label}
					</text>
				);
			})}
		</g>
	);
}
