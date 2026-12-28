import type { ReactNode } from 'react';

type Material = 'yellow' | 'black' | 'plaster' | 'daylight' | 'concrete';

interface BandProps {
	id: string;
	material: Material;
	labelledBy: string;
	/** The Dutch wayfinding sign that hangs in the clerestory. */
	sign?: string;
	children: ReactNode;
	className?: string;
}

/**
 * One full-width floor of the factory. With a `sign`, it opens with a row of
 * windows. When the hall enters the screen, the sign drops on its stop and a beam
 * of daylight crosses the glass.
 */
export function Band({
	id,
	material,
	labelledBy,
	sign,
	children,
	className,
}: BandProps) {
	return (
		<section
			id={id}
			aria-labelledby={labelledBy}
			className={`band on-${material}`}
		>
			{sign && (
				<div className="clerestory" data-reveal="hall">
					<div className="bays flex justify-end">
						<p lang="nl" className="hall-sign">
							{sign}
						</p>
					</div>
				</div>
			)}
			<div className={`bays ${className ?? 'pt-10 pb-20 md:pt-14 md:pb-32'}`}>
				{children}
			</div>
		</section>
	);
}
