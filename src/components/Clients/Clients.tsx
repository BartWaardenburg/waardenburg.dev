import { CompanyLogo } from '@/components/CompanyLogo';
import { clients } from '@/content';

/** The client work. It continues the concrete floor of the archive. */
export function Clients() {
	return (
		<section
			id="clients"
			aria-labelledby="clients-title"
			className="band on-concrete border-t-0"
		>
			<div className="bays pb-20 md:pb-32">
				<h2
					id="clients-title"
					data-reveal="shutter"
					className="display text-[clamp(3.5rem,16cqw,6rem)] lg:text-[min(8cqw,7.25rem)]"
				>
					Built for
				</h2>
				<ul className="plate mt-8 md:mt-10 lg:grid-cols-2">
					{clients.map((c) => (
						<li
							key={c.name}
							data-reveal="wipe"
							className="grid gap-x-8 gap-y-5 p-5 transition-colors duration-150 hover:bg-plaster sm:grid-cols-[11rem_1fr] md:p-7"
						>
							<CompanyLogo logo={c.logo} className="sm:mt-1" />
							<div>
								<h3 className="display-sm text-3xl">{c.name}</h3>
								<p className="mt-2">{c.what}</p>
								<p className="mt-3 font-mono text-sm text-muted">
									via {c.via}, {c.years}
								</p>
							</div>
						</li>
					))}
				</ul>
			</div>
		</section>
	);
}
