import type { CSSProperties } from 'react';

/** Each wheel has the digits two times, so it turns at least one full turn. */
const WHEEL = Array.from({ length: 20 }, (_, i) => i % 10);

/**
 * A value on odometer wheels. Each digit is a wheel that stands on its digit in the
 * HTML, so the value is correct without the animation. When the value is seen,
 * the wheels turn to it from zero. Other characters stand still.
 */
export function Odometer({ value }: { value: string }) {
	let wheels = 0;
	return (
		<span data-reveal="odometer">
			<span className="sr-only">{value}</span>
			<span aria-hidden className="odo select-none">
				{[...value].map((char, i) => {
					if (!/\d/.test(char)) {
						return (
							<span key={i} className="whitespace-pre">
								{char}
							</span>
						);
					}
					const style = { '--digit': char, '--n': wheels++ } as CSSProperties;
					return (
						<span key={i} className="odo-digit">
							<span className="odo-wheel" style={style}>
								{WHEEL.map((digit, turn) => (
									<span key={turn}>{digit}</span>
								))}
							</span>
						</span>
					);
				})}
			</span>
		</span>
	);
}
