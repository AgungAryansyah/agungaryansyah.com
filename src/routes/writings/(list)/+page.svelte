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
			<div class="space-y-3">
				{#each group.works as work (work.slug)}
					<div class="flex">
						<span class="w-20 flex-none whitespace-nowrap text-body">{work.displayDate}</span>
						<a
							href="/writings/{work.slug}"
							class="font-semibold text-link underline decoration-accent decoration-1 underline-offset-2 hover:decoration-link"
						>
							{work.title}
						</a>
					</div>
				{/each}
			</div>
		</section>
	{/each}
</div>
