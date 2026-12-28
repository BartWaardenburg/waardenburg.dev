'use client';

import { useInView, useMotionValueEvent } from 'motion/react';
import { useRef, useState } from 'react';

import type { TerminalLine } from '@/content';
import { useReplay } from '@/lib/useReplay';

const SECONDS = 3.4;

const STYLE: Record<TerminalLine['kind'], { line: string; marker?: string }> = {
	cmd: { line: 'font-semibold' },
	dim: { line: 'text-muted' },
	blank: { line: '' },
	head: { line: 'font-semibold', marker: 'text-yellow' },
	fault: { line: 'font-semibold', marker: 'text-fault' },
	path: { line: '' },
	fail: { line: 'font-semibold', marker: 'text-fault' },
};

/** The steps of the wait after the command, before the first line of output. */
const WAIT = 8;
/** The steps that one printed line takes. A blank line takes one step. */
const PRINT = 4;

/**
 * The steps of one line. A command is typed, one step per character. A line of
 * output is printed at once.
 */
const stepsOf = (line: TerminalLine): number => {
	if (line.kind === 'cmd') return line.text.length + WAIT;
	return line.kind === 'blank' ? 1 : PRINT;
};

interface TerminalProps {
	lines: readonly TerminalLine[];
	title?: string;
}

/**
 * An industrial console. The first time it is seen it types its command and
 * prints the output, line by line. "Run again" plays the session again. The part
 * that is not there yet is invisible, so the console never changes size.
 */
export function Terminal({ lines, title = 'zsh: fallow' }: TerminalProps) {
	const ref = useRef<HTMLDivElement>(null);
	const onScreen = useInView(ref);
	const total = lines.reduce((sum, line) => sum + stepsOf(line), 0);
	const [step, setStep] = useState(total);
	/** The session has played. The lines of the server HTML do not print themselves. */
	const [played, setPlayed] = useState(false);
	const { progress, replay } = useReplay(ref, SECONDS);
	useMotionValueEvent(progress, 'change', (v) => {
		setStep(Math.floor(v * total));
		if (v < 1) setPlayed(true);
	});
	const done = step >= total;

	const starts = lines.map((_, i) =>
		lines.slice(0, i).reduce((sum, line) => sum + stepsOf(line), 0),
	);

	return (
		<div ref={ref} className="on-black surface flex flex-col self-start">
			<div className="flex items-stretch justify-between border-b-2 border-line">
				<p className="label px-4 py-3 text-muted md:px-6">{title}</p>
				<button
					type="button"
					onClick={replay}
					className="key label cursor-pointer border-l-2 border-line px-4 text-yellow -outline-offset-3 hover:bg-yellow hover:text-ink hover:[--focus:var(--color-ink)] motion-reduce:hidden md:px-6"
				>
					Run again
				</button>
			</div>
			<p className="sr-only">{lines.map((l) => l.text).join('\n')}</p>
			<pre
				aria-hidden
				className="p-4 font-mono text-xs leading-[1.7] wrap-anywhere whitespace-pre-wrap md:p-6 md:text-sm md:leading-[1.7]"
			>
				{lines.map((line, i) => {
					const start = starts[i] ?? 0;
					const typed = line.kind === 'cmd';
					const here = step >= start && step < start + stepsOf(line);
					const shown = typed
						? Math.min(line.text.length, Math.max(0, step - start))
						: step >= start
							? line.text.length
							: 0;
					const { line: style, marker } = STYLE[line.kind];
					const text = line.text.slice(0, shown);
					return (
						<div key={i} className={`min-h-[1.7em] ${style}`}>
							{typed && <span className="text-yellow">$ </span>}
							<span
								className={
									typed
										? here
											? 'caret'
											: undefined
										: played && step >= start
											? 'teletype inline-block'
											: undefined
								}
							>
								{marker ? (
									<>
										<span className={marker}>{text.slice(0, 1)}</span>
										{text.slice(1)}
									</>
								) : (
									text
								)}
							</span>
							<span className="invisible">{line.text.slice(shown)}</span>
						</div>
					);
				})}
				<div className="min-h-[1.7em]">
					<span className={done ? undefined : 'invisible'}>
						<span className="text-yellow">$ </span>
						<span
							className={
								done ? `caret ${onScreen ? 'caret-blink' : ''}` : undefined
							}
						/>
					</span>
				</div>
			</pre>
		</div>
	);
}
