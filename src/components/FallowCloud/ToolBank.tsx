'use client';

import { useState } from 'react';

interface Tool {
	name: string;
	body: string;
	/** The call of the tool, with its documented arguments. */
	call: string;
}

/**
 * The tools of the hosted MCP server as a bank of keys. The key under the
 * pointer, or the key that was pressed, puts the call of its tool on the console
 * line below. The line has the height of the longest call, so the page does not move.
 */
export function ToolBank({ tools }: { tools: readonly Tool[] }) {
	const [index, setIndex] = useState(0);
	const active = tools[index];

	return (
		<div className="mt-6">
			<ul className="grid gap-[3px] sm:grid-cols-2 lg:grid-cols-4">
				{tools.map((tool, i) => (
					<li key={tool.name} className="flex">
						<button
							type="button"
							aria-pressed={i === index}
							onClick={() => setIndex(i)}
							onPointerEnter={() => setIndex(i)}
							className="on-black surface group w-full cursor-pointer p-5 pb-7 text-left -outline-offset-6"
						>
							<span className="key flex items-center justify-between gap-3 group-active:translate-y-0.5">
								<code className="-mx-1.5 px-1.5 py-0.5 font-mono text-[0.9375rem] font-semibold text-yellow group-aria-pressed:bg-yellow group-aria-pressed:text-ink">
									{tool.name}
								</code>
								<span className="lamp" data-on={i === index ? '' : undefined} />
							</span>
							<span className="mt-3 block text-[0.9375rem]">{tool.body}</span>
						</button>
					</li>
				))}
			</ul>
			<div className="on-black surface mt-[3px] flex flex-wrap items-baseline gap-x-5 gap-y-1 px-5 py-4 font-mono text-sm">
				<p className="label text-muted">MCP call</p>
				<div className="grid min-w-0 flex-1 basis-[16rem] *:col-start-1 *:row-start-1">
					{tools.map((tool) => (
						<code key={tool.name} aria-hidden className="invisible break-words">
							{tool.call}
						</code>
					))}
					<output aria-live="polite">
						{active && (
							<code
								key={active.name}
								className="teletype inline-block break-words text-yellow"
							>
								{active.call}
							</code>
						)}
					</output>
				</div>
			</div>
		</div>
	);
}
