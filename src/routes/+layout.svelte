<script lang="ts">
	import './layout.css';
	import favicon from '$lib/assets/agung1.webp';
	import { theme } from '$lib/stores/theme';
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

	function toggleTheme() {
		theme.update((t) => (t === 'light' ? 'dark' : 'light'));
	}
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
			<button
				type="button"
				onclick={toggleTheme}
				class="text-xl text-heading"
				aria-label={$theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme'}
			>
				<!-- dark icon -->
				<svg
					class="block h-6 w-6 dark:hidden"
					fill="currentColor"
					viewBox="0 0 35 35"
					aria-hidden="true"
					xmlns="http://www.w3.org/2000/svg"
				>
					<path
						d="M18.44,34.68a18.22,18.22,0,0,1-2.94-.24,18.18,18.18,0,0,1-15-20.86A18.06,18.06,0,0,1,9.59.63,2.42,2.42,0,0,1,12.2.79a2.39,2.39,0,0,1,1,2.41L11.9,3.1l1.23.22A15.66,15.66,0,0,0,23.34,21h0a15.82,15.82,0,0,0,8.47.53A2.44,2.44,0,0,1,34.47,25,18.18,18.18,0,0,1,18.44,34.68ZM10.67,2.89a15.67,15.67,0,0,0-5,22.77A15.66,15.66,0,0,0,32.18,24a18.49,18.49,0,0,1-9.65-.64A18.18,18.18,0,0,1,10.67,2.89Z"
					/>
				</svg>
				<!-- light icon -->
				<svg
					class="hidden h-6 w-6 dark:block"
					fill="currentColor"
					viewBox="-5.5 0 32 32"
					aria-hidden="true"
					xmlns="http://www.w3.org/2000/svg"
				>
					<path
						d="M11.875 6v2.469c0 0.844-0.375 1.25-1.156 1.25s-1.156-0.406-1.156-1.25v-2.469c0-0.813 0.375-1.219 1.156-1.219s1.156 0.406 1.156 1.219zM14.219 9.25l1.438-2.031c0.469-0.625 1.063-0.75 1.656-0.313s0.656 1 0.188 1.688l-1.438 2c-0.469 0.688-1.031 0.75-1.656 0.313-0.594-0.438-0.656-0.969-0.188-1.656zM5.781 7.25l1.469 2c0.469 0.688 0.406 1.219-0.219 1.656-0.594 0.469-1.156 0.375-1.625-0.313l-1.469-2c-0.469-0.688-0.406-1.219 0.219-1.656 0.594-0.469 1.156-0.375 1.625 0.313zM10.719 11.125c2.688 0 4.875 2.188 4.875 4.875 0 2.656-2.188 4.813-4.875 4.813s-4.875-2.156-4.875-4.813c0-2.688 2.188-4.875 4.875-4.875zM1.594 11.813l2.375 0.75c0.781 0.25 1.063 0.719 0.813 1.469-0.219 0.75-0.75 0.969-1.563 0.719l-2.313-0.75c-0.781-0.25-1.063-0.75-0.844-1.5 0.25-0.719 0.75-0.938 1.531-0.688zM17.5 12.563l2.344-0.75c0.813-0.25 1.313-0.031 1.531 0.688 0.25 0.75-0.031 1.25-0.844 1.469l-2.313 0.781c-0.781 0.25-1.281 0.031-1.531-0.719-0.219-0.75 0.031-1.219 0.813-1.469zM10.719 18.688c1.5 0 2.719-1.219 2.719-2.688 0-1.5-1.219-2.719-2.719-2.719s-2.688 1.219-2.688 2.719c0 1.469 1.188 2.688 2.688 2.688zM0.906 17.969l2.344-0.75c0.781-0.25 1.313-0.063 1.531 0.688 0.25 0.75-0.031 1.219-0.813 1.469l-2.375 0.781c-0.781 0.25-1.281 0.031-1.531-0.719-0.219-0.75 0.063-1.219 0.844-1.469zM18.219 17.219l2.344 0.75c0.781 0.25 1.063 0.719 0.813 1.469-0.219 0.75-0.719 0.969-1.531 0.719l-2.344-0.781c-0.813-0.25-1.031-0.719-0.813-1.469 0.25-0.75 0.75-0.938 1.531-0.688zM3.938 23.344l1.469-1.969c0.469-0.688 1.031-0.781 1.625-0.313 0.625 0.438 0.688 0.969 0.219 1.656l-1.469 1.969c-0.469 0.688-1.031 0.813-1.656 0.375-0.594-0.438-0.656-1.031-0.188-1.719zM16.063 21.375l1.438 1.969c0.469 0.688 0.406 1.281-0.188 1.719s-1.188 0.281-1.656-0.344l-1.438-2c-0.469-0.688-0.406-1.219 0.188-1.656 0.625-0.438 1.188-0.375 1.656 0.313zM11.875 23.469v2.469c0 0.844-0.375 1.25-1.156 1.25s-1.156-0.406-1.156-1.25v-2.469c0-0.844 0.375-1.25 1.156-1.25s1.156 0.406 1.156 1.25z"
					/>
				</svg>
			</button>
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
