import type { CSSProperties } from 'react';

import { logoMasks } from '@/lib/logoMasks';

/** The height, in rem, of a logo that is three times as wide as it is high. */
const BASE_HEIGHT = 2.75;
const BASE_RATIO = 3;

/**
 * A company logo in one colour. It is decoration: the name of the company is always
 * in the text next to it. Wide logos get less height and tall logos get more, so
 * that all of them cover about the same area.
 */
export function CompanyLogo({
	logo,
	className,
}: {
	/** a path from `logos` in content.ts */
	logo: string;
	className?: string;
}) {
	const mask = logoMasks[logo];
	if (!mask) return null;
	const height = BASE_HEIGHT * Math.sqrt(BASE_RATIO / mask.ratio);
	return (
		<span
			aria-hidden
			className={`company-logo ${className ?? ''}`}
			style={
				{
					'--logo': `url(${mask.src})`,
					height: `${height.toFixed(2)}rem`,
					aspectRatio: mask.ratio,
				} as CSSProperties
			}
		/>
	);
}
