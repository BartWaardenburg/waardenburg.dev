'use client';

import { useEffect, useState } from 'react';

import { site } from '@/content';

const COPIED_MS = 1800;

/** `ready` is the button before its first use. After a copy it goes back to `idle`. */
type CopyState = 'ready' | 'idle' | 'copied' | 'failed';

const LABEL: Record<CopyState, string> = {
	ready: 'Copy address',
	idle: 'Copy address',
	copied: 'Copied',
	failed: 'Not copied',
};

/**
 * Copies the address. The label is one flap of a split-flap board: it falls over
 * to the answer and falls back. When the browser refuses the copy, a message
 * shows the address to select by hand.
 */
export function CopyAddress() {
	const [state, setState] = useState<CopyState>('ready');

	useEffect(() => {
		if (state !== 'copied') return;
		const timer = window.setTimeout(() => setState('idle'), COPIED_MS);
		return () => window.clearTimeout(timer);
	}, [state]);

	const copy = async (): Promise<void> => {
		try {
			await navigator.clipboard.writeText(site.email);
			setState('copied');
		} catch {
			setState('failed');
		}
	};

	return (
		<>
			<button
				type="button"
				onClick={copy}
				className={`btn min-w-[10.5rem] [perspective:14rem] ${state === 'copied' ? 'border-plaster! bg-plaster! text-ink!' : ''}`}
			>
				<span
					key={state}
					className={state === 'ready' ? 'block' : 'flap block'}
				>
					{LABEL[state]}
				</span>
			</button>
			<p
				role="status"
				className={state === 'failed' ? 'order-last basis-full' : 'sr-only'}
			>
				{state === 'copied' && `${site.email} copied to the clipboard`}
				{state === 'failed' && (
					<>
						The browser did not allow the copy. Select{' '}
						<span className="font-semibold text-yellow select-all">
							{site.email}
						</span>{' '}
						and copy it by hand.
					</>
				)}
			</p>
		</>
	);
}
