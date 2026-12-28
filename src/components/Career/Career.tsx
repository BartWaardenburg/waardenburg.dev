import { Band } from '@/components/Band';
import { career, halls, type Role } from '@/content';

function Entry({ entry }: { entry: Role }) {
	return (
		<li
			data-reveal="row"
			className={`ruled group px-[var(--gutter)] lg:px-5 ${entry.highlight ? 'on-yellow surface' : ''}`}
		>
			<div className="grid gap-x-8 gap-y-2 py-5 lg:grid-cols-[10rem_4fr_8fr] lg:items-baseline lg:py-6">
				<p className="stamp display-sm text-2xl whitespace-nowrap">
					{entry.years}
				</p>
				<h3 className="display text-3xl leading-[0.95] md:text-4xl">
					{entry.org}
				</h3>
				<div>
					<p className="text-lg leading-snug font-bold">{entry.role}</p>
					<p className="mt-1.5 max-w-[44rem] text-muted">{entry.body}</p>
					<p className="mt-2.5 font-mono text-sm text-muted">
						{entry.tags.join(', ')}
					</p>
				</div>
			</div>
		</li>
	);
}

export function Career() {
	return (
		<Band
			id="career"
			material="concrete"
			labelledBy="career-title"
			sign={halls.career.sign}
			className="pt-10 pb-16 md:pt-14 md:pb-24"
		>
			<h2
				id="career-title"
				data-reveal="shutter"
				className="display text-[clamp(4rem,20cqw,7rem)] lg:text-[min(12.4cqw,11.25rem)]"
			>
				12 years of web platforms.
			</h2>
			<p className="mt-8 max-w-[46rem] text-lg md:mt-10 md:text-xl">
				From front-end consultant to tech lead to chapter lead for 35
				developers, across ANWB, the Dutch government and agencies. Design
				systems, accessibility, and architecture for sites with hundreds of
				thousands of daily users.
			</p>
			<ol className="-mx-[var(--gutter)] mt-12 border-b-2 border-rule md:mt-16 lg:-mx-5">
				{career.map((r) => (
					<Entry key={`${r.org}-${r.years}`} entry={r} />
				))}
			</ol>
		</Band>
	);
}
