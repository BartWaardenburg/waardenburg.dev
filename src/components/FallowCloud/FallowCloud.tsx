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

			<div className="mt-14 border-t-[3px] border-rule pt-6 md:mt-20">
				<h3 className="display-sm text-2xl md:text-3xl">
					Hosted MCP tools that coding agents call on production
				</h3>
				<ToolBank tools={fallowCloud.tools} />
			</div>
		</Band>
	);
}
