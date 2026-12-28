import type { CSSProperties } from 'react';

import { Odometer } from '@/components/Motion/Odometer';

interface RatingPlateProps {
	items: readonly { label: string; value: string }[];
	/** Sets the columns of the plate. */
	className?: string;
	valueClassName?: string;
	/** The cells are stamped when the page opens (`load`) or when the plate is seen. */
	enter?: 'load' | 'view';
	/** Shows each value with digits on odometer wheels. Only for values that are counts. */
	odometer?: boolean;
}

/** The stamp of the first cell after the page opens, and the time between two cells. */
const LOAD_START_MS = 560;
const LOAD_STEP_MS = 80;

/** A machine rating plate: a bordered block of labels and values. */
export function RatingPlate({
	items,
	className,
	valueClassName = 'text-[1.75rem] lg:text-[2rem]',
	enter = 'view',
	odometer = false,
}: RatingPlateProps) {
	return (
		<dl className={`plate ${className ?? 'grid-cols-2'}`}>
			{items.map((item, i) => (
				<div
					key={item.label}
					data-reveal={enter === 'view' ? 'wipe' : undefined}
					className={`px-4 pt-3 pb-4 md:px-5 md:pt-4 md:pb-5 ${enter === 'load' ? 'load-wipe' : ''}`}
					style={
						enter === 'load'
							? ({
									'--at': `${LOAD_START_MS + i * LOAD_STEP_MS}ms`,
								} as CSSProperties)
							: undefined
					}
				>
					<dt className="label">{item.label}</dt>
					<dd className={`display-sm mt-2 ${valueClassName}`}>
						{odometer ? <Odometer value={item.value} /> : item.value}
					</dd>
				</div>
			))}
		</dl>
	);
}
