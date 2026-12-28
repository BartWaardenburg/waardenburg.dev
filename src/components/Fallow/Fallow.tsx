import { Arrow } from '@/components/Arrow';
import { Band } from '@/components/Band';
import { RatingPlate } from '@/components/RatingPlate';
import { Terminal } from '@/components/Terminal';
import { fallow, halls } from '@/content';
import { external } from '@/lib/external';
import type { Stats } from '@/lib/stats';

const compact = new Intl.NumberFormat('en', {
	notation: 'compact',
	maximumFractionDigits: 1,
});

export function Fallow({ stats }: { stats: Stats }) {
	const readings = [
		{
			label: 'npm, last 30 days',
			value: compact.format(stats.fallowDownloads),
		},
		{ label: 'GitHub stars', value: compact.format(stats.fallowStars) },
		{ label: 'Framework plugins', value: '100+' },
		{ label: 'Kinds of findings', value: String(fallow.finds.length) },
	];

	return (
		<Band
			id="fallow"
			material="plaster"
			labelledBy="fallow-title"
			sign={halls.fallow.sign}
		>
			<div className="grid gap-x-14 gap-y-8 lg:grid-cols-[7fr_5fr] lg:items-end">
				<h2
					id="fallow-title"
					data-reveal="shutter"
					className="display fit leading-[0.8] [--em:2.9] lg:text-[min(21cqw,19rem)]"
				>
					{fallow.name}
				</h2>
				<div>
					<p className="text-2xl leading-tight font-bold tracking-[-0.01em] text-balance">
						{fallow.tagline}
					</p>
					<p className="mt-4 max-w-[38rem] text-muted">{fallow.intro}</p>
					<div className="mt-6 flex flex-wrap items-center gap-x-7 gap-y-4">
						<a href={fallow.url} {...external} className="btn">
							fallow.tools <Arrow />
						</a>
						<a href={fallow.repo} {...external} className="link">
							Star on GitHub <Arrow />
						</a>
					</div>
				</div>
			</div>

			<RatingPlate
				items={readings}
				odometer
				className="mt-12 grid-cols-2 md:mt-16 lg:grid-cols-4"
				valueClassName="text-5xl md:text-6xl"
			/>

			<div className="mt-12 grid gap-x-14 gap-y-12 md:mt-16 lg:grid-cols-[7fr_5fr]">
				<Terminal lines={fallow.terminal} />
				<div>
					<h3 className="display text-4xl md:text-5xl">What one run reports</h3>
					<dl className="mt-6 border-b-2 border-rule">
						{fallow.finds.map((f) => (
							<div
								key={f.name}
								data-reveal="row"
								className="ruled grid gap-x-6 gap-y-1 py-3 sm:grid-cols-[10rem_1fr] sm:items-baseline"
							>
								<dt className="display-sm text-2xl">{f.name}</dt>
								<dd className="text-[0.9375rem] text-muted">{f.body}</dd>
							</div>
						))}
					</dl>
				</div>
			</div>

			<ul className="mt-16 grid border-t-[3px] border-rule md:mt-24 md:grid-cols-3">
				{fallow.steps.map((step) => (
					<li
						key={step.title}
						data-reveal="rise"
						className="border-line pt-5 pb-7 not-first:border-t md:pr-8 md:pb-2 md:not-first:border-t-0 md:not-first:border-l md:not-first:pl-6"
					>
						<h3 className="display text-3xl leading-[0.95] md:text-4xl">
							{step.title}
						</h3>
						<p className="mt-4 max-w-md text-muted">{step.body}</p>
					</li>
				))}
			</ul>

			<ul
				aria-label="Where Fallow runs"
				className="mt-10 flex flex-wrap gap-x-7 gap-y-2 border-t border-line pt-5 font-mono text-sm md:mt-14"
			>
				{fallow.integrations.map((item) => (
					<li key={item}>{item}</li>
				))}
			</ul>
		</Band>
	);
}
