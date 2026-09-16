<script lang="ts">
	import Seo from '$lib/components/Seo.svelte';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();
</script>

<Seo
	title="Writings | Agung Aryansyah"
	description="Writing by Agung Aryansyah about backend engineering, machine learning, teaching, and practical software development."
	path="/writings"
/>

<div class="stagger-children space-y-6">
	<h1 class="sr-only">Writings</h1>
	{#each data.worksByYear as group (group.year)}
		<section>
			<h2 class="mb-2 text-lg font-semibold">{group.year}</h2>
			<div class="space-y-5">
				{#each group.works as work (work.slug)}
					<div class="grid grid-cols-[5rem_minmax(0,1fr)] gap-x-2">
						<time datetime={work.date} class="whitespace-nowrap text-body">{work.displayDate}</time>
						<div>
							<h3 class="font-semibold">
								<a
									href="/writings/{work.slug}"
									class="text-link underline decoration-accent decoration-1 underline-offset-2 hover:decoration-link"
								>
									{work.title}
								</a>
							</h3>
							<p class="mt-1 text-sm leading-relaxed text-body">{work.description}</p>
						</div>
					</div>
				{/each}
			</div>
		</section>
	{/each}
</div>
