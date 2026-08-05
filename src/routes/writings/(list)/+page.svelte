<script lang="ts">
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();
</script>

<svelte:head>
	<title>Writings | Agung Aryansyah</title>
	<meta
		name="description"
		content="Writing by Agung Aryansyah about software engineering, teaching, and machine learning."
	/>
</svelte:head>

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
