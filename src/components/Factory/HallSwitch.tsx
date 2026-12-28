'use client';

import { createContext, use, useMemo, useState, type ReactNode } from 'react';

/** The halls of the factory drawing, in the order of the thesis. */
export const HALLS = ['agents', 'checks', 'runtime'] as const;
export type HallName = (typeof HALLS)[number];

interface HallSwitch {
	/** The hall that is on: the hall under the pointer, or else the selected hall. */
	active: HallName | null;
	selected: HallName | null;
	/** Shows a hall while the pointer is on it. `null` ends the preview. */
	preview: (hall: HallName | null) => void;
	/** Selects a hall. The selected hall goes off again. */
	select: (hall: HallName) => void;
}

const HallSwitchContext = createContext<HallSwitch | null>(null);

/** Shares the hall that is on between the thesis, the drawing and the switchboard. */
export function HallSwitchProvider({ children }: { children: ReactNode }) {
	const [selected, setSelected] = useState<HallName | null>(null);
	const [pointed, setPointed] = useState<HallName | null>(null);
	const value = useMemo<HallSwitch>(
		() => ({
			active: pointed ?? selected,
			selected,
			preview: setPointed,
			select: (hall) => {
				setPointed(null);
				setSelected((now) => (now === hall ? null : hall));
			},
		}),
		[pointed, selected],
	);
	return <HallSwitchContext value={value}>{children}</HallSwitchContext>;
}

export function useHallSwitch(): HallSwitch {
	const value = use(HallSwitchContext);
	if (!value) throw new Error('useHallSwitch needs a HallSwitchProvider');
	return value;
}
