'use client';

import { HALLS, useHallSwitch } from '@/components/Factory';

interface ThesisProps {
	lines: readonly { title: string; body: string }[];
}

/**
 * The three lines of the thesis. Each line belongs to one hall of the factory
 * drawing: the line is marked while its hall is on, and the pointer on a line
 * turns its hall on.
 */
export function Thesis({ lines }: ThesisProps) {
	const { active, preview } = useHallSwitch();
	return (
		<ul className="mt-14 border-b-[3px] border-rule md:mt-20">
			{lines.map((line, i) => {
				const hall = HALLS[i];
				return (
					<li
						key={line.title}
						data-reveal="row"
						data-on={hall && active === hall ? '' : undefined}
						onPointerEnter={() => hall && preview(hall)}
						onPointerLeave={() => preview(null)}
						className="ruled row group grid gap-x-10 gap-y-3 pt-5 pb-5 [--rule-w:3px] lg:grid-cols-[1fr_23rem] lg:items-center"
					>
						<h3 className="display text-[clamp(3rem,14.5cqw,6rem)] text-yellow group-data-on:text-ink lg:text-[min(6.9cqw,6.2rem)]">
							{line.title}
						</h3>
						<p className="max-w-[26rem] text-pretty">{line.body}</p>
					</li>
				);
			})}
		</ul>
	);
}
