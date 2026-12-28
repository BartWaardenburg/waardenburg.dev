'use client';

import { useSyncExternalStore } from 'react';

const REDUCE_QUERY = '(prefers-reduced-motion: reduce)';

const subscribe = (onChange: () => void): (() => void) => {
	const mq = window.matchMedia(REDUCE_QUERY);
	mq.addEventListener('change', onChange);
	return () => mq.removeEventListener('change', onChange);
};

const getSnapshot = (): boolean => window.matchMedia(REDUCE_QUERY).matches;

const getServerSnapshot = (): boolean => false;

/** Subscribes to live changes in the visitor's `prefers-reduced-motion` setting. */
export const usePrefersReducedMotion = (): boolean =>
	useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
