import { AgentReady } from '@/components/AgentReady';
import { Career } from '@/components/Career';
import { Clients } from '@/components/Clients';
import { Contact } from '@/components/Contact';
import { Fallow } from '@/components/Fallow';
import { FallowCloud } from '@/components/FallowCloud';
import { Header } from '@/components/Header';
import { Hero } from '@/components/Hero';
import { Manifesto } from '@/components/Manifesto';
import { OpenSource } from '@/components/OpenSource';
import { Talks } from '@/components/Talks';
import { getStats } from '@/lib/stats';

// npm and GitHub numbers refresh once a day
export const revalidate = 86400;

export default async function HomePage() {
	const stats = await getStats();
	return (
		<>
			<Header />
			<main id="main" tabIndex={-1}>
				<Hero />
				<Manifesto />
				<Fallow stats={stats} />
				<FallowCloud />
				<AgentReady />
				<OpenSource />
				<Talks />
				<Career />
				<Clients />
				<Contact />
			</main>
		</>
	);
}
