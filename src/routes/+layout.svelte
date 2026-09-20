<script lang="ts">
	import './layout.css';
	import favicon from '$lib/assets/agung1.webp';
	import { page } from '$app/stores';
	import { onNavigate } from '$app/navigation';
	import { isExperienceHost, routeUrl } from '$lib/site';

	let { children } = $props();

	const hostname = $derived($page.url.hostname);
	const isExperience = $derived(isExperienceHost(hostname) || $page.url.pathname === '/experience');
	const isHome = $derived(!isExperience && $page.url.pathname === '/');
	const isWritings = $derived(!isExperience && $page.url.pathname.startsWith('/writings'));
	const isConnect = $derived(!isExperience && $page.url.pathname === '/connect');

	$effect(() => {
		document.body.classList.add('animation-ready');
	});

	function sectionIndex(url: URL) {
		if (isExperienceHost(url.hostname) || url.pathname === '/experience') return 1;
		if (url.pathname.startsWith('/writings')) return 2;
		if (url.pathname === '/connect') return 3;
		return 0;
	}

	onNavigate((navigation) => {
		if (
			!document.startViewTransition ||
			!navigation.from ||
			!navigation.to ||
			matchMedia('(prefers-reduced-motion: reduce)').matches
		) {
			return;
		}

		const from = sectionIndex(navigation.from.url);
		const to = sectionIndex(navigation.to.url);
		if (from === to) return;

		const root = document.documentElement;
		root.dataset.slide = to > from ? 'forward' : 'back';
		document.body.classList.remove('animation-ready');

		return new Promise((resolve) => {
			const transition = document.startViewTransition(async () => {
				resolve();
				await navigation.complete;
			});
			transition.finished.finally(() => delete root.dataset.slide);
		});
	});
</script>

<svelte:head><link rel="icon" href={favicon} /></svelte:head>

<div class="min-h-screen bg-bg px-4 py-12">
	<div class="fade-stagger mx-auto max-w-3xl space-y-8">
		<!-- Logo/Name  -->
		<div class="flex justify-between">
			<a
				href={routeUrl('/', hostname)}
				class="text-4xl font-bold text-heading"
				aria-label="Agung home">Agung.</a
			>
		</div>

		<!-- Navigation  -->
		<nav class="justify-left flex gap-6 border-b border-border pb-2 font-semibold text-link">
			<a
				href={routeUrl('/', hostname)}
				class="hover:underline"
				class:underline={isHome}
				aria-current={isHome ? 'page' : undefined}>home</a
			>
			<a
				href={routeUrl('/experience', hostname)}
				class="hover:underline"
				class:underline={isExperience}
				aria-current={isExperience ? 'page' : undefined}>experience</a
			>
			<a
				href={routeUrl('/writings', hostname)}
				class="hover:underline"
				class:underline={isWritings}
				aria-current={isWritings ? 'page' : undefined}>writings</a
			>
			<a
				href={routeUrl('/connect', hostname)}
				class="hover:underline"
				class:underline={isConnect}
				aria-current={isConnect ? 'page' : undefined}>connect</a
			>
		</nav>

		<!-- Page content goes here -->
		<div class="[view-transition-name:page]">
			{@render children()}
		</div>
	</div>
</div>
