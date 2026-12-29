import { Arrow } from '@/components/Arrow';
import { Band } from '@/components/Band';
import { RatingPlate } from '@/components/RatingPlate';
import { halls, isAgentReady as iar } from '@/content';
import { external } from '@/lib/external';

import { ScanReport } from './ScanReport';

export function AgentReady() {
	return (
		<Band
			id="isagentready"
			material="daylight"
			labelledBy="iar-title"
			sign={halls.agentReady.sign}
		>
			<h2
				id="iar-title"
				data-reveal="shutter"
				className="display fit [--em:5.32]"
			>
				{iar.name}
			</h2>
			<div className="mt-8 grid grid-cols-[minmax(0,1fr)] gap-x-14 gap-y-12 md:mt-12 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
				<div className="min-w-0 lg:order-last lg:flex lg:flex-col">
					<p className="text-2xl leading-tight font-bold tracking-[-0.01em] text-balance">
						{iar.tagline}
					</p>
					<p className="mt-4 max-w-[38rem] text-muted">{iar.intro}</p>
					<div className="mt-6 flex flex-wrap items-center gap-x-7 gap-y-4">
						<a href={iar.url} {...external} className="btn">
							Scan your site <Arrow />
						</a>
						<a href={iar.repo} {...external} className="link">
							Source on GitHub <Arrow />
						</a>
					</div>
					<RatingPlate
						items={iar.facts}
						odometer
						className="mt-10 sm:grid-cols-3 lg:mt-auto"
						valueClassName="text-3xl md:text-4xl"
					/>
				</div>
				<ScanReport />
			</div>

			<ul className="mt-16 grid border-t-[3px] border-rule sm:grid-cols-2 md:mt-24 lg:grid-cols-4">
				{iar.surfaces.map((s) => (
					<li
						key={s.name}
						data-reveal="rise"
						className="border-line pt-5 pb-7 not-first:border-t sm:pr-6 sm:not-first:border-t-0 lg:not-first:border-l lg:not-first:pl-6"
					>
						<h3 className="display-sm text-3xl">{s.name}</h3>
						<p className="mt-2 text-muted">{s.body}</p>
					</li>
				))}
			</ul>
			<ul
				aria-label="Built with"
				className="mt-6 flex flex-wrap gap-x-7 gap-y-2 border-t border-line pt-5 font-mono text-sm md:mt-10"
			>
				{iar.stack.map((t) => (
					<li key={t}>{t}</li>
				))}
			</ul>
		</Band>
	);
}
