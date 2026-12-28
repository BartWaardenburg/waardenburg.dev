'use client';

import { HALLS, useHallSwitch } from './HallSwitch';

interface SwitchboardProps {
	/** One line per hall, in the order of the halls. */
	lines: readonly { title: string; body: string }[];
	/** The text when no hall is on. */
	legend: string;
}

/**
 * The switchboard below the drawing: one key per hall, and a readout of the
 * thesis line of the hall that is on. The readout always has the height of its
 * longest text, so the page does not move.
 */
export function Switchboard({ lines, legend }: SwitchboardProps) {
	const { active, selected, preview, select } = useHallSwitch();
	const index = active ? HALLS.indexOf(active) : -1;
	const line = lines[index];

	return (
		<div className="on-black surface grid lg:grid-cols-[auto_1fr]">
			<div
				role="group"
				aria-label="Halls of the factory"
				className="grid grid-cols-3 border-b-2 border-line lg:border-r-2 lg:border-b-0"
			>
				{HALLS.map((hall) => (
					<button
						key={hall}
						type="button"
						aria-pressed={selected === hall}
						data-on={active === hall ? '' : undefined}
						onClick={() => select(hall)}
						onPointerEnter={() => preview(hall)}
						onPointerLeave={() => preview(null)}
						className="key display-sm flex min-h-12 cursor-pointer items-center justify-center gap-2.5 px-3 text-lg tracking-[0.02em] -outline-offset-3 not-first:border-l-2 not-first:border-line data-on:bg-yellow data-on:text-ink data-on:[--focus:var(--color-ink)] sm:text-xl lg:px-6"
					>
						<span className="lamp" data-on={active === hall ? '' : undefined} />
						{hall}
					</button>
				))}
			</div>
			<div className="grid px-4 py-3.5 *:col-start-1 *:row-start-1 md:px-6">
				{[{ title: '', body: legend }, ...lines].map((sizer) => (
					<p key={sizer.title} aria-hidden className="invisible">
						<span className="display-sm block text-xl">{sizer.title}</span>
						<span className="block max-w-[52rem] text-[0.9375rem]">
							{sizer.body}
						</span>
					</p>
				))}
				<p aria-live="polite">
					<span key={index} className="teletype block">
						{line && (
							<span className="display-sm block text-xl text-yellow">
								{line.title}
							</span>
						)}
						<span className="block max-w-[52rem] text-[0.9375rem]">
							{line ? line.body : legend}
						</span>
					</span>
				</p>
			</div>
		</div>
	);
}
