/**
 * Makes the social images from the SVG files in scripts/art. All text in those
 * files is outlined, so the result does not depend on the installed fonts.
 *
 * Run with: pnpm generate:social
 */

import path from 'node:path';
import sharp from 'sharp';

const NAMES = ['og-image', 'twitter-image'];

for (const name of NAMES) {
	const file = path.join('public', `${name}.png`);
	await sharp(path.join('scripts/art', `${name}.svg`))
		.png({ palette: true, colours: 32, compressionLevel: 9 })
		.toFile(file);
	console.log(`  ${file}`);
}
