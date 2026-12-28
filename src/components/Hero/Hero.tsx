import type { CSSProperties } from 'react';

import { RatingPlate } from '@/components/RatingPlate';
import { hero, site } from '@/content';

import { HeroBridge } from './HeroBridge';

/**
 * The first band. Its entrance is CSS that plays when the page opens: the lines of
 * the headline come up behind a mask, the rule draws, the bridge comes in, and the
 * plate is stamped cell by cell.
 */
export function Hero() {
	return (
		<section
			aria-labelledby="hero-title"
			className="on-yellow band overflow-clip border-t-0"
		>
			<div className="bays relative pt-10 pb-14 md:pt-11 md:pb-16">
				<div className="relative pb-8 text-[clamp(3rem,17cqw,5.5rem)] md:pb-9 md:text-[min(10.6cqw,9.6rem,max(16svh,6rem))]">
					<HeroBridge />
					<h1
						id="hero-title"
						className="display hero-title relative text-[1em]"
					>
						<span className="sr-only">{site.name}: </span>
						{hero.titleLines.map((line, i) => (
							<span
								key={line}
								className="hero-line md:block"
								style={{ '--i': i } as CSSProperties}
							>
								<span>{line} </span>
							</span>
						))}
					</h1>
					<span
						aria-hidden
						className="load-draw absolute inset-x-0 bottom-0 h-[3px] origin-left bg-rule [--at:380ms]"
					/>
				</div>

				<div className="mt-8 grid gap-10 md:mt-8 lg:grid-cols-[5fr_7fr] lg:gap-14">
					<div>
						<p className="load-rise max-w-[36rem] text-lg leading-[1.5] font-medium text-pretty [--at:480ms] md:text-xl">
							{hero.lede}
						</p>
						<div className="load-rise mt-7 flex flex-wrap items-center gap-x-7 gap-y-4 [--at:580ms]">
							<a href="#fallow" className="btn">
								See Fallow
							</a>
							<a href="#dotjs" className="link">
								Watch the dotJS talk
							</a>
						</div>
					</div>
					<RatingPlate
						items={hero.plate}
						enter="load"
						className="self-start sm:grid-cols-2"
					/>
				</div>
			</div>
		</section>
	);
}
