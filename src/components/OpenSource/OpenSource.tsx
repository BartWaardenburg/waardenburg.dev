import { Arrow } from '@/components/Arrow';
import { Band } from '@/components/Band';
import { contributions, halls, openSource } from '@/content';
import { external } from '@/lib/external';

export function OpenSource() {
	return (
		<Band
			id="open-source"
			material="concrete"
			labelledBy="oss-title"
			sign={halls.openSource.sign}
		>
			<div className="grid gap-x-14 gap-y-6 lg:grid-cols-[7fr_5fr] lg:items-end">
				<h2
					id="oss-title"
					data-reveal="shutter"
					className="display text-[clamp(4rem,20cqw,7rem)] lg:text-[min(10.2cqw,9.2rem)]"
				>
					Open source, shipped.
				</h2>
				<p className="max-w-[36rem] text-lg">
					Tools for developers, and more and more for their agents: Rust SDKs on
					the Oxc stack, MCP servers that turn real APIs into safe tools, and
					skills that teach agents to use them. All public, all MIT licensed.
				</p>
			</div>

			<ul className="mt-12 border-b-[3px] border-rule md:mt-16">
				{openSource.map((p) => (
					<li key={p.name} data-reveal="row" className="ruled [--rule-w:3px]">
						<a
							href={p.url}
							{...external}
							className="row grid gap-x-10 gap-y-3 py-6 -outline-offset-3 lg:grid-cols-[5fr_7fr] lg:py-7"
						>
							<h3 className="display text-[2.5rem] break-words md:text-5xl">
								{p.name}
							</h3>
							<div className="lg:grid lg:grid-cols-[1fr_auto] lg:gap-x-8 lg:pr-3">
								<div>
									<p className="max-w-[42rem]">{p.body}</p>
									<p className="mt-3 font-mono text-sm text-muted">
										{p.kind}: {p.tags.join(', ')}
									</p>
								</div>
								<Arrow className="hidden text-3xl lg:block" />
							</div>
						</a>
					</li>
				))}
			</ul>

			<div className="mt-16 grid gap-x-14 gap-y-8 md:mt-24 lg:grid-cols-[4fr_8fr]">
				<div>
					<h3 className="display text-5xl md:text-6xl">Contributed upstream</h3>
					<p className="mt-4 max-w-sm text-muted">
						Fixes that landed in projects I use every day, from Preact support
						in Storybook to a coverage hook in Vitest.
					</p>
				</div>
				<ul className="border-t-2 border-rule">
					{contributions.map((c) => (
						<li key={c.url} data-reveal="rise">
							<a
								href={c.url}
								{...external}
								className="row grid grid-cols-[1fr_auto] items-baseline gap-x-6 gap-y-1 border-b border-line py-3.5 -outline-offset-3 md:grid-cols-[14rem_1fr_auto]"
							>
								<span className="font-bold">{c.project}</span>
								<span className="col-span-2 row-start-2 text-[0.9375rem] text-muted md:col-span-1 md:row-start-auto">
									{c.what}
								</span>
								<span className="col-start-2 row-start-1 flex items-center gap-3 font-mono text-sm md:col-start-auto md:row-start-auto md:pr-2">
									{c.year}
									<Arrow />
								</span>
							</a>
						</li>
					))}
				</ul>
			</div>
		</Band>
	);
}
