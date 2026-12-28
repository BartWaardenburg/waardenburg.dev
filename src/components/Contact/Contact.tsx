import { Arrow } from '@/components/Arrow';
import { Band } from '@/components/Band';
import { fallow, fallowCloud, halls, isAgentReady, site } from '@/content';
import { external } from '@/lib/external';

import { CopyAddress } from './CopyAddress';

const LINKS = [
	{ href: site.github, label: 'GitHub' },
	{ href: site.linkedin, label: 'LinkedIn' },
	{ href: site.twitter, label: 'X' },
	{ href: fallow.url, label: fallow.name },
	{ href: fallowCloud.url, label: fallowCloud.name },
	{ href: isAgentReady.url, label: isAgentReady.name },
];

const YEAR = new Date().getFullYear();

export function Contact() {
	return (
		<Band
			id="contact"
			material="black"
			labelledBy="contact-title"
			sign={halls.contact.sign}
			className="pt-10 pb-8 md:pt-14"
		>
			<h2 id="contact-title" className="sr-only">
				Contact
			</h2>
			<p className="max-w-[46rem] text-xl leading-[1.5] text-pretty md:text-2xl">
				Conference talks, workshops, or advisory on building and maintaining
				software factories, AI-driven development, and deterministic
				verification. I would love to hear about it.
			</p>
			<p data-reveal="shutter" className="mt-10 md:mt-14">
				<a
					href={`mailto:${site.email}`}
					className="display fit block w-fit [--em:9.5] text-yellow hover:text-plaster"
				>
					{site.email}
				</a>
			</p>
			<div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-5">
				<CopyAddress />
				<p>{site.availability}</p>
			</div>

			<div className="mt-16 grid gap-x-14 gap-y-12 border-t-[3px] border-rule pt-8 md:mt-24 lg:grid-cols-[7fr_5fr]">
				<nav aria-label="Directory">
					<ul className="sm:columns-2 sm:gap-14">
						{Object.values(halls).map((hall) => (
							<li key={hall.href} className="break-inside-avoid">
								<a
									href={hall.href}
									className="row group flex items-baseline gap-4 border-b border-line py-2.5 -outline-offset-3"
								>
									<span
										lang="nl"
										className="display-sm w-24 text-2xl text-yellow group-hover:text-ink group-focus-visible:text-ink"
									>
										{hall.sign}
									</span>
									<span>{hall.label}</span>
								</a>
							</li>
						))}
					</ul>
				</nav>
				<ul className="grid grid-cols-2 content-start gap-x-8 gap-y-3">
					{LINKS.map((l) => (
						<li key={l.label}>
							<a href={l.href} {...external} className="link">
								{l.label} <Arrow />
							</a>
						</li>
					))}
				</ul>
			</div>

			<footer className="mt-14 text-sm text-muted">
				© {YEAR} {site.name}, {site.location}
			</footer>
		</Band>
	);
}
