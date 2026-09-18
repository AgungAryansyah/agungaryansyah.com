<script lang="ts">
	import type { Experience } from '$lib/data/experiences/types';
	import Seo from '$lib/components/Seo.svelte';
	import { page } from '$app/stores';
	import { routeUrl, site } from '$lib/site';

	let { data }: { data: { experiences: Experience[] } } = $props();

	const hostname = $derived($page.url.hostname);
</script>

<Seo
	title="Experience | Agung Aryansyah"
	description="AI/ML engineering, backend development, teaching, and research experience of Agung Aryansyah at Universitas Brawijaya and Komdigi."
	url={`${site.experienceUrl}/`}
/>

<h1 class="sr-only">Experience</h1>

<div class="stagger-children relative">
	<div
		class="absolute top-0 bottom-0 left-3 w-0.5 bg-border md:left-[42%] md:-translate-x-1/2"
	></div>

	{#each data.experiences as exp (exp.title)}
		<div class="relative pb-8 last:pb-0">
			<div
				class="absolute top-1 left-[6px] h-3 w-3 rounded-full border-2 border-link bg-bg md:left-[42%] md:-translate-x-1/2"
			></div>

			<div class="pl-8 md:grid md:grid-cols-[0.85fr_auto_1.15fr] md:gap-6 md:pl-0">
				<div class="md:text-right">
					<span class="text-sm text-muted">{exp.period}</span>
					<h2 class="text-lg font-semibold text-heading">
						{exp.title}
					</h2>
					{#if exp.organization}
						<p class="text-sm text-body">{exp.organization}</p>
					{/if}
				</div>

				<div class="hidden md:block md:w-8"></div>

				<div>
					<p class="text-sm leading-relaxed text-body">
						{exp.description}
					</p>

					{#if exp.images}
						{#if exp.layout === 'side-stack' && exp.images.length === 3}
							<div class="mt-3 grid w-fit grid-cols-[auto_auto] grid-rows-[auto_auto] gap-2">
								<img
									src={exp.images[0].src}
									alt={exp.images[0].alt}
									width={exp.images[0].width}
									height={exp.images[0].height}
									loading="lazy"
									decoding="async"
									class="col-start-1 row-start-1 h-32 w-auto rounded-lg object-contain"
								/>
								<img
									src={exp.images[1].src}
									alt={exp.images[1].alt}
									width={exp.images[1].width}
									height={exp.images[1].height}
									loading="lazy"
									decoding="async"
									class="col-start-1 row-start-2 h-32 w-auto rounded-lg object-contain"
								/>
								<img
									src={exp.images[2].src}
									alt={exp.images[2].alt}
									width={exp.images[2].width}
									height={exp.images[2].height}
									loading="lazy"
									decoding="async"
									class="col-start-2 row-span-2 h-64 w-auto rounded-lg object-contain"
								/>
							</div>
						{:else}
							<div class="mt-3 flex flex-wrap gap-2">
								{#each exp.images as img (img.src)}
									<img
										src={img.src}
										alt={img.alt}
										width={img.width}
										height={img.height}
										loading="lazy"
										decoding="async"
										class="h-32 w-auto rounded-lg object-cover"
									/>
								{/each}
							</div>
						{/if}
					{/if}

					{#if exp.links}
						<div class="mt-2 flex flex-wrap gap-x-4 gap-y-1">
							{#each exp.links as link (link.url)}
								<a
									href={link.url.startsWith('/') ? routeUrl(link.url, hostname) : link.url}
									target={link.url.startsWith('/') ? undefined : '_blank'}
									rel={link.url.startsWith('/') ? undefined : 'noopener noreferrer'}
									class="text-sm font-semibold text-link underline decoration-accent decoration-1 underline-offset-2 hover:decoration-link"
								>
									{link.text}
								</a>
							{/each}
						</div>
					{/if}
				</div>
			</div>
		</div>
	{/each}
</div>
