import { Archivo, Barlow_Condensed, JetBrains_Mono } from 'next/font/google';

/** Factory signage: headings, hall signs and the values on the rating plates. */
export const display = Barlow_Condensed({
	subsets: ['latin'],
	display: 'swap',
	weight: ['700', '800'],
	variable: '--font-barlow',
});

/** Running text. A variable font, so one file covers 400 to 700. */
export const body = Archivo({
	subsets: ['latin'],
	display: 'swap',
	variable: '--font-archivo',
});

/** Code, tool names, plate labels and readouts. */
export const mono = JetBrains_Mono({
	subsets: ['latin'],
	display: 'swap',
	variable: '--font-jetbrains',
});
