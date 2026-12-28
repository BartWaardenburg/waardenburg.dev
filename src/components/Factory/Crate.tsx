import { n } from './geometry';

/** `raw` comes from the agents, `checked` passed the checks, `fault` did not. */
export type CrateKind = 'raw' | 'checked' | 'fault';

const FILL: Record<CrateKind, string> = {
	raw: 'fill-plaster',
	checked: 'fill-yellow',
	fault: 'fill-fault',
};

interface CrateProps {
	/** The centre of the bottom edge. */
	x: number;
	y: number;
	size: number;
	stroke: number;
	kind: CrateKind;
	/** The slope of the belt, in degrees. */
	angle?: number;
}

/** An industrial crate: chamfered corners, two steel bands and a label. */
export function Crate({ x, y, size, stroke, kind, angle = 0 }: CrateProps) {
	const half = size / 2;
	const cut = size * 0.13;
	const side = size - 2 * cut;
	return (
		<g
			transform={`translate(${n(x)} ${n(y)})${angle ? ` rotate(${angle.toFixed(2)})` : ''}`}
			className="stroke-ink"
		>
			<path
				d={`M${n(-half + cut)} ${n(-size)}h${n(side)}l${n(cut)} ${n(cut)}v${n(side)}l${n(-cut)} ${n(cut)}h${n(-side)}l${n(-cut)} ${n(-cut)}v${n(-side)}Z`}
				className={FILL[kind]}
				strokeWidth={stroke}
			/>
			<path
				d={`M${n(-half)} ${n(-size * 0.72)}h${n(size)}M${n(-half)} ${n(-size * 0.24)}h${n(size)}`}
				strokeWidth={stroke * 0.6}
			/>
			<path
				d={`M${n(-size * 0.2)} ${n(-size * 0.48)}h${n(size * 0.4)}`}
				strokeWidth={size * 0.12}
			/>
		</g>
	);
}
