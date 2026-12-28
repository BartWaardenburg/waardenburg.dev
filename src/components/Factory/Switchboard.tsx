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
 * longest text, so the page does not move. A separate line tells screen readers
 * about the change.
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
				// on the group, not on a key: between two keys the hall never goes off
				onPointerLeave={() => preview(null)}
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
						className="key display-sm flex min-h-12 cursor-pointer items-center justify-center gap-2.5 px-3 text-lg tracking-[0.02em] -outline-offset-3 not-first:border-l-2 not-first:border-line [--key-text:var(--color-daylight)] sm:text-xl lg:px-6"
					>
						<span className="lamp" data-on={active === hall ? '' : undefined} />
						{hall}
					</button>
				))}
			</div>
			<div className="px-4 py-3.5 md:px-6">
				<div aria-hidden className="readout">
					{[{ title: '', body: legend }, ...lines].map((text, i) => (
						<p
							key={text.title}
							data-line
							data-on={i === index + 1 ? '' : undefined}
						>
							{text.title && (
								<span className="display-sm block text-xl text-yellow">
									{text.title}
								</span>
							)}
							<span className="block max-w-[52rem] text-[0.9375rem]">
								{text.body}
							</span>
						</p>
					))}
				</div>
				<p aria-live="polite" className="sr-only">
					{line ? `${line.title}. ${line.body}` : legend}
				</p>
			</div>
		</div>
	);
}
