// All copy on the site, in one place.

export const site = {
	name: 'Bart Waardenburg',
	email: 'bart@waardenburg.dev',
	location: 'The Hague, NL',
	github: 'https://github.com/BartWaardenburg',
	linkedin: 'https://www.linkedin.com/in/bartwaardenburg',
	twitter: 'https://x.com/bartwaardenburg',
	availability:
		'Building Fallow & Fallow Cloud · Talks, workshops & advisory on software factories',
};

export const nav = [
	{ href: '#fallow', label: 'Fallow' },
	{ href: '#isagentready', label: 'IsAgentReady' },
	{ href: '#open-source', label: 'Open source' },
	{ href: '#talks', label: 'Talks' },
	{ href: '#career', label: 'Career' },
];

/** The halls of the page, in walking order. The names are Dutch wayfinding signs. */
export const halls = {
	fallow: { href: '#fallow', sign: 'Hal 01', label: 'Fallow' },
	cloud: { href: '#fallow-cloud', sign: 'Hal 02', label: 'Fallow Cloud' },
	agentReady: { href: '#isagentready', sign: 'Hal 03', label: 'IsAgentReady' },
	openSource: { href: '#open-source', sign: 'Hal 04', label: 'Open source' },
	talks: { href: '#talks', sign: 'Podium', label: '8 talks' },
	career: { href: '#career', sign: 'Archief', label: '12 years' },
	contact: { href: '#contact', sign: 'Receptie', label: 'Contact' },
} as const;

export const hero = {
	/** One poster headline. Each entry is one line on a wide screen. */
	titleLines: [
		'I build and maintain',
		'software factories,',
		'and share what',
		'holds up.',
	],
	lede: 'Creator of Fallow and Fallow Cloud (Rust on Oxc). Focused on AI-driven development backed by deterministic verification. Speaker from meetups to dotJS. Twelve years of leading and shipping web platforms before that.',
	plate: [
		{ label: 'Builds', value: 'Fallow + Fallow Cloud' },
		{ label: 'Speaks', value: '8 talks, meetups to dotJS' },
		{ label: 'Before', value: '12 years of web platforms' },
		{ label: 'Based', value: site.location },
	],
};

/** The three lines of the software factory thesis. */
export const thesis = [
	{
		title: 'AI-driven development',
		body: 'Coding agents write the change. People decide what gets built and own the result.',
	},
	{
		title: 'Deterministic checks',
		body: 'The same code gives the same findings on every run, so CI can gate on them.',
	},
	{
		title: 'Runtime verification',
		body: 'Call counts per function and per deployment show what runs in production and what is cold.',
	},
];

/** What the factory drawing shows, for the readout below it when no hall is on. */
export const factoryLegend =
	'Conveyor bridges carry crates from the hall of the agents to the hall of the checks, and from there to runtime. The second bridge carries fewer crates, because the checks hold some back.';

export const manifesto =
	'For twelve years I led and built web platforms, design systems, and government portals, from ANWB to the Ministry of Health. When coding agents started writing code faster than teams could verify it, I started building the tools and workflows for software factories: AI-driven development, deterministic checks, and production runtime verification. I build them in the open, and I explain what works from a stage, in docs, and in the terminal.';

export interface TerminalLine {
	/** `fault` is a finding with the red marker, `fail` is the closing summary. */
	kind: 'cmd' | 'dim' | 'blank' | 'head' | 'fault' | 'path' | 'fail';
	text: string;
}

export const fallow = {
	name: 'Fallow',
	url: 'https://fallow.tools',
	repo: 'https://github.com/fallow-rs/fallow',
	tagline: 'Codebase intelligence for TypeScript and JavaScript.',
	intro:
		'Linters read your code one file at a time. Fallow builds the full project graph and runs 151 rules across 11 categories: dead code, duplication and semantic clones, health and complexity hotspots, architecture boundaries and import cycles, styling drift, reachable security sinks, mutation testing, and feature flags. One Rust binary on Oxc, with an optional --type-aware companion and a public empirical outcome ledger.',
	pluginCount: '150+',
	ruleCount: '151',
	steps: [
		{
			title: 'Your code is a graph.',
			body: 'Every import is an edge. Over 150 built-in framework plugins resolve Next.js, Vite, Nuxt, Astro, SvelteKit, Angular, Vitest and workspaces without setup, so Fallow knows what nothing reaches.',
		},
		{
			title: 'One binary. 151 rules.',
			body: 'Built in Rust on Oxc with an optional --type-aware companion. Deterministic findings with stable fingerprints, 16 output formats (JSON, SARIF, CodeClimate, PR comments), and pre-registered rule studies in fallow-rs/evals.',
		},
		{
			title: 'Where developers and agents work.',
			body: 'CLI, VS Code, Neovim, Zed, JetBrains, LSP, GitHub Actions, GitLab CI, Node bindings, a 15-tool MCP server with Code Mode, and one-command setup for Claude Code, Codex, Grok Build, OpenCode, Gemini CLI and Copilot.',
		},
	],
	terminal: [
		{ kind: 'cmd', text: 'npx fallow audit' },
		{ kind: 'dim', text: 'Audit scope: 19 changed files vs HEAD~15' },
		{ kind: 'blank', text: '' },
		{ kind: 'fault', text: '● Unused files (2)' },
		{ kind: 'path', text: '  packages/vitest/src/public/reporters.ts' },
		{
			kind: 'path',
			text: '  test/coverage-test/test/configuration-options.test-d.ts',
		},
		{ kind: 'blank', text: '' },
		{ kind: 'head', text: '● Circular dependencies (6)' },
		{ kind: 'path', text: '  packages/vitest/src/integrations/vi.ts' },
		{ kind: 'dim', text: '    → wait.ts → vi.ts' },
		{ kind: 'blank', text: '' },
		{
			kind: 'fail',
			text: '✗ dead code: 156 issues · complexity: 6 findings · duplication: 8 clone groups (1.05s)',
		},
	] satisfies TerminalLine[],
	finds: [
		{
			name: 'Dead code',
			body: 'Unused files, exports, types, class and enum members, and dependencies, with dry-run auto-fix',
		},
		{
			name: 'Duplication',
			body: 'Clone groups across JS, TS, CSS, Vue, Svelte and Astro, plus opt-in similar-code intent detection',
		},
		{
			name: 'Health & complexity',
			body: 'Cyclomatic and cognitive hotspots, CRAP scores, coverage gaps, churn, and a 0 to 100 health score',
		},
		{
			name: 'Architecture & guard',
			body: 'Import cycles, boundary presets (layered, hexagonal, feature-sliced, bulletproof, deep-modules), and pre-edit guard',
		},
		{
			name: 'Security',
			body: '50 opt-in reachable sink and dataflow rules for injection, SSRF, open redirects, secrets and unsafe headers',
		},
		{
			name: 'Styling drift',
			body: 'Off-system CSS values, unused tokens and classes, selector complexity, and broken references',
		},
		{
			name: 'Mutation testing',
			body: 'Opt-in fallow mutation mutates source code against your test suite to expose untested behavior',
		},
		{
			name: 'PR gates & flags',
			body: 'fallow audit gates pull requests on newly introduced issues only; fallow flags tracks flag retirement',
		},
	],
	integrations: [
		'CLI',
		'VS Code',
		'Neovim',
		'Zed',
		'JetBrains',
		'LSP',
		'MCP + Code Mode',
		'GitHub Actions',
		'GitLab CI',
		'SARIF & CodeClimate',
		'Node bindings',
		'Agent skills',
	],
};

export const fallowCloud = {
	name: 'Fallow Cloud',
	url: 'https://fallow.cloud',
	tagline:
		'Production intelligence, guardrails, and runtime verification for teams and coding agents.',
	intro:
		'Fallow Cloud joins exact, unsampled production telemetry from Node, Bun, Deno, Cloudflare Workers, Vercel, and browsers with Fallow’s static graph. Beyond function and branch call counts, it tracks deployment diffs, scrubbed production errors, per-function CPU and wall-time bottlenecks, CI test cost against production protection, and deterministic PR and pre-edit guardrails.',
	capabilities: [
		{
			name: 'Runtime coverage',
			body: 'Unsampled function and branch call counts across Node, Bun, Deno, Cloudflare Workers, Vercel and browsers, with opt-in source maps and proven-dead verdicts.',
		},
		{
			name: 'Errors & performance',
			body: 'Scrubbed error groups with triage queues, route patterns, and per-function wall-time impact and p95 latency histograms across deployments.',
		},
		{
			name: 'PR & agent guardrails',
			body: 'Hosted fallow-cloud[bot] GitHub Check Runs and sticky PR comments, agent hooks for Claude Code, Codex, OpenCode and Cursor, plus Agent Yield tracking.',
		},
		{
			name: 'Deploy & test intelligence',
			body: 'Deployment diffs (heated, cooled, stopped, uncalled), canary verification, signed Slack and HTTPS webhooks, and test cost vs production protection.',
		},
	],
	mcpCount: 21,
	/**
	 * Representative tools from the 21-tool hosted MCP server (OAuth). `call`
	 * shows arguments and defaults verified against the server input schemas.
	 */
	tools: [
		{
			name: 'get_production_context',
			body: 'Calls, errors, performance and ownership for a file, function, route or error group.',
			call: 'get_production_context({ repo, file, period_days: 30 })',
		},
		{
			name: 'evaluate_guardrail',
			body: 'Checks a planned edit, refactor or delete against the organization’s guardrail policy.',
			call: "evaluate_guardrail({ repo, stage: 'pre_edit', intent: 'modify', files })",
		},
		{
			name: 'find_performance_bottlenecks',
			body: 'Ranks production wall-time impact, p95 tail latency and regressions between deploys.',
			call: "find_performance_bottlenecks({ repo, rank: 'impact' })",
		},
		{
			name: 'get_test_cost_report',
			body: 'Maps CI test duration against the production functions each test actually protects.',
			call: 'get_test_cost_report({ repo, commit_sha })',
		},
	],
};

export const isAgentReady = {
	name: 'IsAgentReady',
	url: 'https://isagentready.com',
	repo: 'https://github.com/isagentready/isagentready',
	tagline: 'Is your website ready for AI agents?',
	intro:
		'Search is splitting in two: people and agents. IsAgentReady scans any site under methodology 2027-01 across 74 checkpoints with an access gate, four weighted headline categories and a security hygiene panel. Beyond single-URL scores, it runs multi-page site audits, continuous monitoring with regression alerts, public rankings, and MCP App views, open source under AGPL-3.0.',
	scanUrl: 'https://your-site.com',
	checkpoints: 74,
	categories: [
		{ name: 'Access and discovery', weight: 35, score: 94 },
		{ name: 'Readable content', weight: 35, score: 92 },
		{ name: 'Interaction', weight: 15, score: 88 },
		{ name: 'Agent interfaces', weight: 15, score: 84 },
	],
	facts: [
		{ label: 'Checkpoints', value: '74' },
		{ label: 'Categories', value: '4' },
		{ label: 'Languages', value: 'EN · NL' },
	],
	stack: [
		'TypeScript',
		'Effect 4',
		'TanStack Start',
		'Cloudflare Workers & Containers',
		'Alchemy',
		'D1 & R2',
	],
	surfaces: [
		{
			name: 'Web app & rankings',
			body: 'Scored reports, purpose profiles, public rankings, and PDF or Markdown exports.',
		},
		{
			name: 'Site audits & monitoring',
			body: 'Multi-page site audits and continuous monitoring with regression alerts.',
		},
		{
			name: 'MCP & MCP Apps',
			body: 'Hosted MCP server with interactive MCP App views so agents can scan and inspect findings.',
		},
		{
			name: 'CLI & open source',
			body: 'Open-source AGPL-3.0 scanner and terminal or CI CLI built on Effect 4 and Cloudflare.',
		},
	],
};

export interface OssProject {
	name: string;
	kind: string;
	body: string;
	url: string;
	tags: string[];
}

// Only public, MIT-licensed repositories.
export const openSource: OssProject[] = [
	{
		name: 'MCP servers',
		kind: '8 servers · MCP',
		body: 'Real APIs turned into typed, validated tools that coding agents can use safely. Spaceship alone has 47 tools and is listed in the official MCP Registry.',
		url: 'https://github.com/BartWaardenburg?tab=repositories&q=mcp',
		tags: [
			'Spaceship',
			'IsAgentReady',
			'srcmap',
			'Recraft',
			'ANWB',
			'KVK',
			'PostNL',
			'bol',
		],
	},
	{
		name: 'fallow-evals',
		kind: 'Outcome ledger',
		body: 'Pre-registered empirical studies measuring whether static analysis rules actually hold up in practice, publishing supported results, nulls and contradictions together.',
		url: 'https://github.com/fallow-rs/evals',
		tags: ['Empirical evals', 'Ledger', 'MIT / CC BY 4.0'],
	},
	{
		name: 'cargo-fallow',
		kind: 'Rust CLI',
		body: 'Pre-release Cargo subcommand that analyzes Rust workspaces on stable Rust with ra_ap_syntax and runs package mutation tests.',
		url: 'https://github.com/fallow-rs/cargo-fallow',
		tags: ['Rust', 'ra_ap_syntax', 'Mutation'],
	},
	{
		name: 'srcmap',
		kind: 'Rust SDK',
		body: 'Parse, generate, remap and compose source maps. Full ECMA-426 compliance and 3 ns lookups, with WASM and NAPI bindings.',
		url: 'https://github.com/fallow-rs/srcmap',
		tags: ['Rust', 'WASM', 'NAPI'],
	},
	{
		name: 'oxc-coverage-instrument',
		kind: 'Rust',
		body: 'Istanbul-compatible coverage instrumentation on the Oxc parser, verified byte for byte against the reference.',
		url: 'https://github.com/fallow-rs/oxc-coverage-instrument',
		tags: ['Rust', 'Oxc', 'Coverage'],
	},
	{
		name: 'Agent skills',
		kind: 'Skills',
		body: 'Skills that teach Claude Code, Cursor, Codex and 30+ other agents to use Fallow, IsAgentReady and Spaceship well.',
		url: 'https://github.com/fallow-rs/fallow-skills',
		tags: ['Agent Skills', 'Markdown'],
	},
	{
		name: 'IsAgentReady CLI',
		kind: 'CLI',
		body: 'Agent-readiness scans from the terminal or in CI, with scores, grades and recommendations.',
		url: 'https://github.com/BartWaardenburg/isagentready-cli',
		tags: ['TypeScript', 'npm'],
	},
];

export interface Contribution {
	project: string;
	what: string;
	year: string;
	url: string;
}

// Fixes that landed in other projects, newest first.
export const contributions: Contribution[] = [
	{
		project: 'Turso · libsql-client-ts',
		what: 'Fixed silent data loss when using transactions on in-memory databases',
		year: '2026',
		url: 'https://github.com/tursodatabase/libsql-client-ts/pull/342',
	},
	{
		project: 'Vitest',
		what: 'Added the coverage.instrumenter option, so Istanbul coverage can use native instrumenters',
		year: '2026',
		url: 'https://github.com/vitest-dev/vitest/pull/10119',
	},
	{
		project: 'vite-plugin-istanbul',
		what: 'Support for a custom instrumenter',
		year: '2026',
		url: 'https://github.com/iFaxity/vite-plugin-istanbul/pull/402',
	},
	{
		project: 'Homebrew',
		what: 'Added the fallow formula to homebrew-core',
		year: '2026',
		url: 'https://github.com/Homebrew/homebrew-core/pull/280721',
	},
	{
		project: 'Statamic · Eloquent driver',
		what: 'Fixed stale Blink caches after saves and taxonomy null caching',
		year: '2026',
		url: 'https://github.com/statamic/eloquent-driver/pull/586',
	},
	{
		project: 'Preact SSR prepass',
		what: 'Reported that prepass fails on layout effects and proposed the fix. The maintainers landed it, with credit, in the linked pull request',
		year: '2020',
		url: 'https://github.com/preactjs/preact-ssr-prepass/pull/9',
	},
	{
		project: 'Storybook',
		what: 'Added Preact support: the @storybook/preact package',
		year: '2018',
		url: 'https://github.com/storybookjs/storybook/pull/4912',
	},
];

export interface Talk {
	title: string;
	event: string;
	place: string;
	date: string;
	body: string;
	link: { url: string; label: string };
	youtubeId?: string;
	/** The talk on the large black plate. */
	featured?: boolean;
}

export const talks: Talk[] = [
	{
		title: 'Agentic Engineering for React Teams: Give Your Coding Agent a Map',
		event: 'React Advanced',
		place: 'London',
		date: 'Oct 2026',
		body: 'Generating a React component takes seconds. Changing a real React or Next.js codebase safely does not. How codebase intelligence gives agents the system context to know what is dead, what is duplicated and which boundaries a refactor crosses.',
		link: {
			url: 'https://gitnation.com/contents/agentic-engineering-for-react-teams-the-tooling-behind-20x-productivity',
			label: 'Watch on GitNation',
		},
	},
	{
		title: 'Codebase intelligence with Fallow',
		event: 'Frontmania',
		place: 'Netherlands',
		date: 'Oct 2026',
		body: 'What it takes to keep a TypeScript or JavaScript codebase healthy when more of it is written by agents, with Fallow as the working example.',
		link: { url: 'https://frontmania.com/', label: 'Event page' },
	},
	{
		title: 'JavaScript tooling has a blind spot',
		event: 'dotJS',
		place: 'Paris',
		date: 'Sep 2026',
		body: 'Linters check files and TypeScript checks types, but nothing checks the codebase as a whole. Now that agents write more of our code, the questions that matter are codebase-wide: what is dead, what is duplicated, what crosses a boundary. A look at that blind spot, and at how a project-graph view closes it.',
		link: { url: 'https://youtu.be/E2aFrZpnNbo', label: 'Watch on YouTube' },
		youtubeId: 'E2aFrZpnNbo',
		featured: true,
	},
	{
		title: 'Fast Code Generation Is Easy. Safe System-level Change Is Not.',
		event: 'AI Coding Summit',
		place: 'London',
		date: 'Jul 2026',
		body: 'AI tools write good local diffs but miss repo-wide truth: dead exports, duplicated logic, boundary violations and creeping complexity. A workflow where the agent generates, deterministic analysis checks, findings flow back through CLI and MCP, and CI gates the drift.',
		link: {
			url: 'https://gitnation.com/contents/fast-code-generation-is-easy-safe-system-level-change-is-not',
			label: 'Watch on GitNation',
		},
	},
	{
		title:
			"Vibe Coding Doesn't Scale: Deterministic Tooling for Agentic Engineering",
		event: 'FrontValue Meetup',
		place: 'Netherlands',
		date: 'Jun 2026',
		body: 'Vibe coding works until the codebase gets big. Why agent-written code needs deterministic checks, and what those checks look like in a real team.',
		link: {
			url: 'https://www.meetup.com/frontvalue/events/314972778/',
			label: 'Event page',
		},
	},
	{
		title: 'Building a Design System with (P)React',
		event: 'React Amsterdam Meetup',
		place: 'Amsterdam',
		date: 'Feb 2019',
		body: 'The story of the ANWB design system: moving many front-end applications onto one shared component architecture, the process behind it, and the technical choices along the way.',
		link: {
			url: 'https://www.youtube.com/watch?v=L2yOoxzXmw8',
			label: 'Watch on YouTube',
		},
		youtubeId: 'L2yOoxzXmw8',
	},
	{
		title: 'Creating a (P)React Component Library',
		event: 'Rotterdam The Hague Front-end Meetup',
		place: 'The Hague',
		date: '2018',
		body: 'Component architecture for 200 front-end applications and 30 developers: patterns for flexible, composable components that scale across teams.',
		link: {
			url: '/talks/buildingacomponentframework.pdf',
			label: 'Slides (PDF)',
		},
	},
	{
		title: 'React and the Three Layers of Testing',
		event: 'React Amsterdam Meetup',
		place: 'Amsterdam',
		date: '2017',
		body: 'Static analysis, type checking and tests: how to layer them in a React codebase so you can ship often with real confidence instead of false security.',
		link: {
			url: 'https://www.youtube.com/watch?v=piZOil7OicI',
			label: 'Watch on YouTube',
		},
		youtubeId: 'piZOil7OicI',
	},
];

export const teaching = [
	{ value: '8', label: 'talks given, from meetups to dotJS' },
	{ value: '5', label: 'of them in 2026' },
	{ value: '35', label: 'developers in the chapter I led at ANWB' },
];

/** Official logo files in public/logos. `CompanyLogo` shows them in one colour. */
const logos = {
	ind: '/logos/ind.svg',
	rvig: '/logos/rvig.png',
	portofrotterdam: '/logos/portofrotterdam.svg',
	zeeuwsmuseum: '/logos/zeeuwsmuseum.svg',
	vpro: '/logos/vpro.svg',
	rotterdampas: '/logos/rotterdampas.svg',
	acorn: '/logos/acorn.svg',
	oorlogsbronnen: '/logos/oorlogsbronnen.svg',
	rotterdam: '/logos/rotterdam.svg',
	nldesignsystem: '/logos/nldesignsystem.svg',
} as const;

export interface Client {
	name: string;
	logo: string;
	what: string;
	via: string;
	years: string;
}

export const clients: Client[] = [
	{
		name: 'Port of Rotterdam',
		logo: logos.portofrotterdam,
		what: 'Innovation Bridge: an interactive map of the port’s innovation ecosystem with a strategy canvas, built solo on Next.js 16, Mapbox and a Statamic back end.',
		via: 'Norday',
		years: '2025 to 2026',
	},
	{
		name: 'Acorn',
		logo: logos.acorn,
		what: 'A new website for Acorn, which helps smallholder farmers turn agroforestry into carbon income.',
		via: 'Norday',
		years: '2026',
	},
	{
		name: 'Oorlogsbronnen',
		logo: logos.oorlogsbronnen,
		what: 'The national WWII sources platform, linking millions of records into life stories for more than 750,000 people.',
		via: 'Norday',
		years: '2025 to 2026',
	},
	{
		name: 'Rotterdam Inclusief',
		logo: logos.rotterdam,
		what: 'The Rotterdam Inclusief website for the municipality, on Next.js with the Rotterdam Design System.',
		via: 'Norday',
		years: '2025',
	},
	{
		name: 'NL Design System',
		logo: logos.nldesignsystem,
		what: 'The new Rijkshuisstijl as open-source NL Design System components and design tokens, for central-government websites and apps.',
		via: 'Norday',
		years: '2025 to 2026',
	},
	{
		name: 'Zeeuws Museum',
		logo: logos.zeeuwsmuseum,
		what: 'The museum’s website: a Next.js front end on Statamic, with Algolia-powered search through the collection.',
		via: 'Norday',
		years: '2025',
	},
	{
		name: 'VPRO',
		logo: logos.vpro,
		what: 'ClubLees, a reading app for children, in React Native with an immersive reader module.',
		via: 'Norday',
		years: '2025 to 2026',
	},
	{
		name: 'RotterdamPas',
		logo: logos.rotterdampas,
		what: 'The RotterdamPas app for iOS and Android, built in React Native.',
		via: 'Norday',
		years: '2025 to 2026',
	},
	{
		name: 'IND',
		logo: logos.ind,
		what: 'A Vue 3 JSON Forms adapter library and form runtime used across about ten register front ends of the Immigration and Naturalisation Service.',
		via: 'ICTU',
		years: '2025 to now',
	},
	{
		name: 'RvIG',
		logo: logos.rvig,
		what: 'Accessible passport and travel-document application flows, with Keycloak and the NL Design System, audited to WCAG AA.',
		via: 'ICTU',
		years: '2024 to now',
	},
];

export interface Role {
	years: string;
	org: string;
	role: string;
	body: string;
	tags: string[];
	/** Marked with floor yellow in the archive. */
	highlight?: boolean;
}

export const career: Role[] = [
	{
		years: '2025 to 2026',
		org: 'Norday',
		role: 'Senior Full-stack Developer',
		body: 'Built Port of Rotterdam Innovation Bridge solo, and new sites for Acorn, Zeeuws Museum and Rotterdam Inclusief. Worked on Oorlogsbronnen, the RotterdamPas and VPRO ClubLees apps, and the new Rijkshuisstijl in NL Design System.',
		tags: ['Next.js', 'React Native', 'NL Design System', 'Laravel'],
	},
	{
		years: '2024 to now',
		org: 'Dutch Government',
		role: 'Senior Front-end Developer via ICTU, for the IND and RvIG',
		body: 'Front ends Dutch residents rely on. A Vue 3 JSON Forms adapter library used in about 10 register front ends at the Immigration and Naturalisation Service. Passport and travel-document application flows for RvIG, with Keycloak, NL Design System and audited WCAG AA accessibility.',
		tags: ['Vue 3', 'React', 'JSON Schema', 'WCAG AA'],
	},
	{
		years: '2022 to 2024',
		org: 'Sdu',
		role: 'Senior Front-end Developer',
		body: 'Led the rebuild of sdu.nl from scratch on Next.js and Contentful. Worked on a design system shared by many products, and CI/CD on GitHub Actions and AWS.',
		tags: ['Next.js', 'GraphQL', 'Contentful', 'AWS'],
	},
	{
		years: '2020 to 2024',
		org: 'Ministry of Health (VWS)',
		role: 'Tech Lead, Quarantine & Vaccination',
		body: 'The Dutch COVID platforms. A setup that took new Rijkshuisstijl sites live within weeks of starting, with OWASP, WCAG 2.1 audits and Kubernetes on OpenShift.',
		tags: ['React', 'Next.js', 'Sanity', 'Kubernetes'],
		highlight: true,
	},
	{
		years: '2019 to 2020',
		org: 'ANWB',
		role: 'Chapter Lead Front-end',
		body: 'Set the front-end vision for 35 developers. Designed a micro-frontend architecture over Bloomreach, Sitecore and Magento, and a high-traffic e-commerce platform.',
		tags: ['Leadership', 'Architecture', 'AWS'],
		highlight: true,
	},
	{
		years: '2016 to 2019',
		org: 'ANWB',
		role: 'Tech Lead, Design System & Traffic',
		body: 'Built the ANWB design system in Preact. Solution architect for the traffic and route planner apps, which serve about 300,000 visitors a day.',
		tags: ['Preact', 'Storybook', 'Design systems'],
	},
	{
		years: '2013 to 2016',
		org: 'Incentro',
		role: 'Front-end Consultant',
		body: 'Front-end specialist for ANWB. Designed and taught the 7-day front-end course for young professionals and the Advanced Front-End program.',
		tags: ['Teaching', 'AngularJS', 'React'],
	},
];

export const pillars = [
	{
		title: 'Build',
		body: 'Rust and TypeScript. From an Oxc-based analyzer to CI verification pipelines and hosted MCP servers. I ship the thing I talk about.',
	},
	{
		title: 'Teach',
		body: 'Talks at dotJS, React Advanced and React Amsterdam, plus docs and agent skills. I try to make hard tooling ideas feel obvious.',
	},
	{
		title: 'Grow',
		body: 'Performance, SEO and AEO. IsAgentReady exists because I wanted to measure how products get found by people and by agents.',
	},
];
