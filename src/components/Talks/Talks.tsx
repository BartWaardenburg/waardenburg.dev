import Image from 'next/image';

import { Arrow } from '@/components/Arrow';
import { Band } from '@/components/Band';
import { Odometer } from '@/components/Motion/Odometer';
import { SplitFlap } from '@/components/Motion/SplitFlap';
import { halls, talks, teaching, type Talk } from '@/content';
import { external } from '@/lib/external';

const featured = talks.find((t) => t.featured);
const board = talks.filter((t) => t !== featured);

function TalkLink({ talk, className }: { talk: Talk; className: string }) {
	return (
		<a href={talk.link.url} {...external} className={className}>
			{talk.link.label} <Arrow />
			<span className="sr-only">: {talk.title} (opens in a new tab)</span>
		</a>
	);
}

/**
 * The large black plate with the still of the recording. The hero links to it. It
 * comes on like a slide in a projector, and its title drops in after it.
 */
function Poster({ talk }: { talk: Talk }) {
	return (
		<article
			id="dotjs"
			data-reveal="wipe"
			className="on-black surface grid xl:grid-cols-[5fr_7fr]"
		>
			<div className="flex flex-col p-5 pb-8 md:p-9">
				<p
					data-follow="shutter"
					className="display text-[clamp(5.5rem,29cqw,9rem)] leading-[0.8] text-yellow xl:text-[min(14cqw,12.6rem)]"
				>
					{talk.event}
				</p>
				<p className="display-sm mt-4 text-2xl">
					{talk.place} / {talk.date}
				</p>
				<h3 className="display mt-10 text-4xl leading-[0.95] md:text-5xl xl:mt-auto xl:pt-12">
					{talk.title}
				</h3>
				<p className="mt-4 max-w-[38rem] text-muted">{talk.body}</p>
				<TalkLink talk={talk} className="btn mt-7 self-start" />
			</div>
			{talk.youtubeId && (
				<div className="relative order-first aspect-video xl:order-none xl:self-end">
					<Image
						src={`https://i.ytimg.com/vi/${talk.youtubeId}/maxresdefault.jpg`}
						alt={`${talk.event}: Bart Waardenburg on stage`}
						fill
						sizes="(min-width: 1440px) 784px, (min-width: 1280px) 55vw, 100vw"
						className="object-cover"
					/>
				</div>
			)}
		</article>
	);
}

/**
 * One row of the departure board. The date and the event turn in on split flaps.
 * The link covers the row, so the whole row opens the talk.
 */
function Departure({ talk }: { talk: Talk }) {
	return (
		<li
			data-reveal="row"
			className="ruled row grid grid-cols-[5.5rem_1fr] gap-x-4 gap-y-3 py-5 lg:grid-cols-[7rem_4fr_7fr_11.5rem] lg:items-baseline lg:gap-x-8"
		>
			<p className="display-sm text-2xl whitespace-nowrap">
				<SplitFlap text={talk.date} />
			</p>
			<div>
				<p className="display-sm text-2xl">
					<SplitFlap text={talk.event} className="block" />
				</p>
				<p className="text-[0.9375rem] text-muted">{talk.place}</p>
			</div>
			<div className="col-span-2 lg:col-span-1">
				<h3 className="text-lg leading-snug font-bold text-pretty">
					{talk.title}
				</h3>
				<p className="mt-1.5 max-w-[42rem] text-[0.9375rem] text-muted">
					{talk.body}
				</p>
			</div>
			<p className="col-span-2 lg:col-span-1 lg:text-right">
				<TalkLink talk={talk} className="link row-link text-[0.9375rem]" />
			</p>
		</li>
	);
}

export function Talks() {
	return (
		<Band
			id="talks"
			material="plaster"
			labelledBy="talks-title"
			sign={halls.talks.sign}
		>
			<h2
				id="talks-title"
				data-reveal="shutter"
				className="display text-[clamp(4rem,20cqw,7rem)] lg:text-[min(12.4cqw,11.25rem)]"
			>
				{talks.length} talks, from meetups to dotJS.
			</h2>
			<dl className="mt-10 grid border-t-[3px] border-rule md:mt-14 md:grid-cols-3">
				{teaching.map((t) => (
					<div
						key={t.label}
						className="flex items-center gap-4 border-line py-3 not-first:border-t md:not-first:border-t-0 md:not-first:border-l md:not-first:pl-6"
					>
						<dt className="order-last max-w-[13rem] leading-snug">{t.label}</dt>
						<dd className="display text-6xl md:text-7xl">
							<Odometer value={t.value} />
						</dd>
					</div>
				))}
			</dl>

			{featured && (
				<div className="mt-10 md:mt-14">
					<Poster talk={featured} />
				</div>
			)}

			<ol className="mt-12 border-b-2 border-rule md:mt-16">
				{board.map((t) => (
					<Departure key={t.title} talk={t} />
				))}
			</ol>
		</Band>
	);
}
