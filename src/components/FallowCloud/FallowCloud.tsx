import { Arrow } from '@/components/Arrow';
import { Band } from '@/components/Band';
import { fallowCloud, halls } from '@/content';
import { external } from '@/lib/external';

import { ToolBank } from './ToolBank';

export function FallowCloud() {
	return (
		<Band
			id="fallow-cloud"
			material="yellow"
			labelledBy="cloud-title"
			sign={halls.cloud.sign}
		>
			<div className="grid gap-x-14 gap-y-8 lg:grid-cols-[1fr_1fr] lg:items-end">
				<h2
					id="cloud-title"
					data-reveal="shutter"
					className="display text-[clamp(5.5rem,30cqw,9rem)] leading-[0.82] lg:text-[min(15cqw,13.5rem)]"
				>
					{fallowCloud.name}
				</h2>
				<div>
					<p className="max-w-[34rem] text-2xl leading-tight font-bold tracking-[-0.01em] text-pretty">
						{fallowCloud.tagline}
					</p>
					<p className="mt-4 max-w-[36rem] font-medium">{fallowCloud.intro}</p>
					<a href={fallowCloud.url} {...external} className="btn mt-6">
						fallow.cloud <Arrow />
					</a>
				</div>
			</div>

			<ul className="mt-14 grid border-t-[3px] border-rule sm:grid-cols-2 md:mt-20 lg:grid-cols-4">
				{fallowCloud.capabilities.map((cap) => (
					<li
						key={cap.name}
						data-reveal="rise"
						className="border-line pt-5 pb-7 not-first:border-t sm:pr-6 sm:not-first:border-t-0 lg:not-first:border-l lg:not-first:pl-6"
					>
						<h3 className="display-sm text-3xl">{cap.name}</h3>
						<p className="mt-2 font-medium">{cap.body}</p>
					</li>
				))}
			</ul>

			<div className="mt-10 border-t-[3px] border-rule pt-6 md:mt-14">
				<h3 className="display-sm text-2xl md:text-3xl">
					{fallowCloud.mcpCount} hosted MCP tools (OAuth) for coding agents on
					production
				</h3>
				<ToolBank tools={fallowCloud.tools} />
			</div>
		</Band>
	);
}
