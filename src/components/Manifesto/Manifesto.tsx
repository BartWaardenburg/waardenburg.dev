import { Factory, HallSwitchProvider, Switchboard } from '@/components/Factory';
import { factoryLegend, manifesto, pillars, thesis } from '@/content';

import { Thesis } from './Thesis';

export function Manifesto() {
	return (
		<section id="about" aria-labelledby="about-title">
			<HallSwitchProvider>
				<div className="on-black band">
					<div className="bays pt-16 pb-16 md:pt-24 md:pb-24">
						<h2 id="about-title" className="sr-only">
							What a software factory needs
						</h2>
						<p
							data-reveal="rise"
							className="max-w-[46rem] text-xl leading-[1.5] text-pretty md:text-2xl"
						>
							{manifesto}
						</p>
						<Thesis lines={thesis} />
					</div>
				</div>

				<div className="on-daylight band">
					<div className="bays pt-12 pb-16 md:pt-16 md:pb-24">
						<Factory />
						{/* the ground of the drawing: the switchboard, and the ground floor below it */}
						<Switchboard lines={thesis} legend={factoryLegend} />
						<ul className="grid border-t-[3px] border-rule md:grid-cols-3">
							{pillars.map((p) => (
								<li
									key={p.title}
									data-reveal="rise"
									className="border-line pt-5 pb-7 not-first:border-t md:pr-8 md:pb-2 md:not-first:border-t-0 md:not-first:border-l md:not-first:pl-6"
								>
									<h3 className="display text-5xl md:text-6xl">{p.title}</h3>
									<p className="mt-4 max-w-sm text-muted">{p.body}</p>
								</li>
							))}
						</ul>
					</div>
				</div>
			</HallSwitchProvider>
		</section>
	);
}
