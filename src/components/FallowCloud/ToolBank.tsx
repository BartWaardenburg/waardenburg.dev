'use client';

import { useState } from 'react';

interface Tool {
	name: string;
	body: string;
	/** The call of the tool, with its documented arguments. */
	call: string;
}

/**
 * The tools of the hosted MCP server as a bank of keys. A press selects a key. The
 * key under the pointer, or else the selected key, puts the call of its tool on the
 * console line below. The line has the height of the longest call, so the page does
 * not move.
 */
export function ToolBank({ tools }: { tools: readonly Tool[] }) {
	const [selected, setSelected] = useState(0);
	const [hovered, setHovered] = useState<number | null>(null);
	const index = hovered ?? selected;

	return (
		<div className="mt-6">
			<ul
				className="grid gap-[3px] sm:grid-cols-2 lg:grid-cols-4"
				onPointerLeave={() => setHovered(null)}
			>
				{tools.map((tool, i) => {
					const on = i === index ? '' : undefined;
					return (
						<li key={tool.name} className="flex">
							<button
								type="button"
								aria-pressed={i === selected}
								onClick={() => {
									setHovered(null);
									setSelected(i);
								}}
								onPointerEnter={() => setHovered(i)}
								className="on-black surface group w-full cursor-pointer p-5 pb-7 text-left -outline-offset-6"
							>
								<span className="flex items-center justify-between gap-3">
									<code
										data-on={on}
										className="key -mx-1.5 min-w-0 px-1.5 py-0.5 font-mono text-sm font-semibold wrap-anywhere group-active:translate-y-0.5 xl:text-[0.9375rem]"
									>
										{tool.name}
									</code>
									<span className="lamp" data-on={on} />
								</span>
								<span className="mt-3 block text-[0.9375rem]">{tool.body}</span>
							</button>
						</li>
					);
				})}
			</ul>
			<div className="on-black surface mt-[3px] flex flex-wrap items-baseline gap-x-5 gap-y-1 px-5 py-4 font-mono text-sm">
				<p className="label text-muted">MCP call</p>
				<div className="min-w-0 flex-1 basis-[16rem]">
					<div aria-hidden className="readout">
						{tools.map((tool, i) => (
							<code
								key={tool.name}
								data-line
								data-on={i === index ? '' : undefined}
								className="min-w-0 break-words text-yellow"
							>
								{tool.call}
							</code>
						))}
					</div>
					<output aria-live="polite" className="sr-only">
						{tools[index]?.call}
					</output>
				</div>
			</div>
		</div>
	);
}
