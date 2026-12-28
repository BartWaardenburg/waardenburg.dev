'use client';

import { motion, useTransform, type MotionValue } from 'motion/react';
import { useRef } from 'react';

import { isAgentReady as iar } from '@/content';
import { useReplay } from '@/lib/useReplay';

const SECONDS = 3.6;

const GRADES = [
	{ from: 90, grade: 'A' },
	{ from: 75, grade: 'B' },
	{ from: 60, grade: 'C' },
	{ from: 40, grade: 'D' },
] as const;

const overall = Math.round(
	iar.categories.reduce((sum, c) => sum + (c.score * c.weight) / 100, 0),
);
const grade = GRADES.find((g) => overall >= g.from)?.grade ?? 'F';

function CategoryRow({
	progress,
	index,
	name,
	weight,
	score,
}: {
	progress: MotionValue<number>;
	index: number;
	name: string;
	weight: number;
	score: number;
}) {
	const start = 0.2 + index * 0.14;
	const range = [start, start + 0.18];
	const scaleX = useTransform(progress, range, [0, score / 100]);
	const value = useTransform(progress, range, [0, score]);
	const shown = useTransform(value, (v) => Math.round(v).toString());
	return (
		<li className="border-t-2 border-rule px-5 py-3.5 md:px-6">
			<div className="flex items-baseline justify-between gap-4">
				<span className="font-semibold">{name}</span>
				<span className="flex items-baseline gap-5 font-mono text-sm tabular-nums">
					<span className="text-muted">weight {weight}%</span>
					<motion.span className="min-w-[2ch] text-right font-semibold">
						{shown}
					</motion.span>
				</span>
			</div>
			<div className="mt-2.5 h-3 border-2 border-rule">
				<motion.div className="h-full origin-left bg-ink" style={{ scaleX }} />
			</div>
		</li>
	);
}

/**
 * An example scan as an inspection plate. It plays when it is seen, and "Scan
 * again" plays it again. The numbers that count up are hidden from assistive
 * technology: a complete report in text is there for screen readers.
 */
export function ScanReport() {
	const ref = useRef<HTMLDivElement>(null);
	const { progress, replay } = useReplay(ref, SECONDS);
	const url = useTransform(progress, (v) =>
		iar.scanUrl.slice(
			0,
			Math.round(Math.min(1, v / 0.18) * iar.scanUrl.length),
		),
	);
	const status = useTransform(progress, (v): string =>
		v < 0.95 ? `Scanning ${iar.checkpoints} checkpoints` : 'Report ready',
	);
	const score = useTransform(progress, [0.75, 0.95], [0, overall]);
	const scoreText = useTransform(score, (v) => Math.round(v).toString());
	const gradeOpacity = useTransform(progress, (v) => (v < 0.95 ? 0 : 1));

	return (
		<div ref={ref} className="min-w-0 border-[3px] border-rule bg-plaster">
			<div className="sr-only">
				<p>
					Example scan of {iar.scanUrl}: score {overall} out of 100, grade{' '}
					{grade}.
				</p>
				<ul>
					{iar.categories.map((c) => (
						<li key={c.name}>
							{c.name}: {c.score} out of 100, weight {c.weight}%.
						</li>
					))}
				</ul>
			</div>
			<div className="on-black surface flex items-stretch justify-between">
				<p
					aria-hidden
					className="min-w-0 flex-1 truncate px-5 py-3 font-mono text-sm md:px-6"
				>
					<motion.span>{url}</motion.span>&nbsp;
				</p>
				<button
					type="button"
					onClick={replay}
					className="key label shrink-0 cursor-pointer border-l-2 border-line px-4 text-yellow -outline-offset-3 hover:bg-yellow hover:text-ink hover:[--focus:var(--color-ink)] motion-reduce:hidden md:px-6"
				>
					Scan again
				</button>
			</div>
			<div aria-hidden>
				<dl className="grid grid-cols-2">
					<div className="px-5 pt-4 pb-5 md:px-6">
						<dt className="label">Score</dt>
						<dd className="display mt-2 text-[7rem] leading-[0.8] tabular-nums md:text-[9rem]">
							<motion.span>{scoreText}</motion.span>
						</dd>
					</div>
					<div className="on-yellow surface border-l-[3px] border-rule px-5 pt-4 pb-5 md:px-6">
						<dt className="label">Grade</dt>
						<dd className="display mt-2 text-[7rem] leading-[0.8] md:text-[9rem]">
							<motion.span style={{ opacity: gradeOpacity }}>
								{grade}
							</motion.span>
						</dd>
					</div>
				</dl>
				<ul>
					{iar.categories.map((c, i) => (
						<CategoryRow key={c.name} progress={progress} index={i} {...c} />
					))}
				</ul>
			</div>
			<p className="flex flex-wrap justify-between gap-x-6 border-t-2 border-rule px-5 py-3 text-sm text-muted md:px-6">
				<span>Example scan. The real one runs at isagentready.com.</span>
				<motion.span aria-hidden className="font-mono">
					{status}
				</motion.span>
			</p>
		</div>
	);
}
