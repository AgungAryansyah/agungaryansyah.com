<script lang="ts">
	import './layout.css';
	import favicon from '$lib/assets/agung1.webp';
	import { page } from '$app/stores';
	import { onNavigate } from '$app/navigation';
	import { cookieDomain, isExperienceHost, isSiteHost, routeUrl } from '$lib/site';

	let { children } = $props();

	const currentUrl = $derived($page.url);
	const hostname = $derived(currentUrl.hostname);
	const isExperience = $derived(
		isExperienceHost(hostname) || currentUrl.pathname === '/experience'
	);
	const isHome = $derived(!isExperience && currentUrl.pathname === '/');
	const isWritings = $derived(!isExperience && currentUrl.pathname.startsWith('/writings'));
	const isConnect = $derived(!isExperience && currentUrl.pathname === '/connect');

	let exiting = false;

	function clearSlideState() {
		exiting = false;
		const root = document.documentElement;
		delete root.dataset.slide;
		delete root.dataset.slideIn;
		delete root.dataset.slideOut;
	}

	function handlePageShow(event: PageTransitionEvent) {
		if (event.persisted) {
			clearSlideState();
		}
	}

	function handleSlideInEnd(event: AnimationEvent) {
		if (event.animationName === 'slide-in') {
			clearSlideState();
		}
	}

	function writeSlideCookie(direction: 'forward' | 'back') {
		try {
			const domain = cookieDomain(window.location.hostname);
			const parts = [`nav_slide=${direction}`, 'path=/', 'max-age=10', 'SameSite=Lax'];
			if (domain) parts.push(`domain=${domain}`);
			if (window.location.protocol === 'https:') parts.push('Secure');
			document.cookie = parts.join('; ');
		} catch {
			return;
		}
	}

	$effect(() => {
		const root = document.documentElement;
		if ('slideIn' in root.dataset) {
			const timeout = window.setTimeout(clearSlideState, 500);
			return () => window.clearTimeout(timeout);
		}
		document.body.classList.add('animation-ready');
	});

	function sectionIndex(url: Pick<URL, 'hostname' | 'pathname'>) {
		if (isExperienceHost(url.hostname) || url.pathname === '/experience') return 1;
		if (url.pathname.startsWith('/writings')) return 2;
		if (url.pathname === '/connect') return 3;
		return 0;
	}

	function handleCrossOriginClick(event: MouseEvent) {
		if (
			event.defaultPrevented ||
			event.button !== 0 ||
			event.metaKey ||
			event.ctrlKey ||
			event.shiftKey ||
			event.altKey ||
			matchMedia('(prefers-reduced-motion: reduce)').matches
		) {
			return;
		}

		const anchor = (event.target as Element | null)?.closest('a[href]');
		if (!(anchor instanceof HTMLAnchorElement)) return;
		if ((anchor.target && anchor.target !== '_self') || anchor.hasAttribute('download')) return;

		let targetUrl: URL;
		try {
			targetUrl = new URL(anchor.href, window.location.href);
		} catch {
			return;
		}

		if (targetUrl.origin === window.location.origin || !isSiteHost(targetUrl.hostname)) return;

		const from = sectionIndex(window.location);
		const to = sectionIndex(targetUrl);
		if (from === to) return;

		event.preventDefault();
		if (exiting) return;
		exiting = true;

		const direction = to > from ? 'forward' : 'back';
		const nextUrl = new URL(targetUrl.href);
		if (cookieDomain(window.location.hostname)) {
			writeSlideCookie(direction);
		} else {
			nextUrl.searchParams.set('nav_slide', direction);
		}

		const root = document.documentElement;
		document.body.classList.remove('animation-ready');
		delete root.dataset.slideIn;
		root.dataset.slide = direction;
		root.dataset.slideOut = '';

		window.setTimeout(() => {
			window.location.href = nextUrl.href;
		}, 180);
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
		delete root.dataset.slideIn;
		delete root.dataset.slideOut;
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

<svelte:window onclick={handleCrossOriginClick} onpageshow={handlePageShow} />

<svelte:head><link rel="icon" href={favicon} /></svelte:head>

<div class="min-h-screen bg-bg px-4 py-12">
	<div class="fade-stagger mx-auto max-w-3xl space-y-8">
		<!-- Logo/Name  -->
		<div class="flex justify-between">
			<a
				href={routeUrl('/', currentUrl)}
				class="text-4xl font-bold text-heading"
				aria-label="Agung home">Agung.</a
			>
		</div>

		<!-- Navigation  -->
		<nav class="justify-left flex gap-6 border-b border-border pb-2 font-semibold text-link">
			<a
				href={routeUrl('/', currentUrl)}
				class="hover:underline"
				class:underline={isHome}
				aria-current={isHome ? 'page' : undefined}>home</a
			>
			<a
				href={routeUrl('/experience', currentUrl)}
				class="hover:underline"
				class:underline={isExperience}
				aria-current={isExperience ? 'page' : undefined}>experience</a
			>
			<a
				href={routeUrl('/writings', currentUrl)}
				class="hover:underline"
				class:underline={isWritings}
				aria-current={isWritings ? 'page' : undefined}>writings</a
			>
			<a
				href={routeUrl('/connect', currentUrl)}
				class="hover:underline"
				class:underline={isConnect}
				aria-current={isConnect ? 'page' : undefined}>connect</a
			>
		</nav>

		<!-- Page content goes here -->
		<div class="page-content [view-transition-name:page]" onanimationend={handleSlideInEnd}>
			{@render children()}
		</div>
	</div>
</div>
