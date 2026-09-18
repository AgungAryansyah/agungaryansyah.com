<script lang="ts">
	import { absoluteUrl, site } from '$lib/site';

	type Schema = Record<string, unknown> | Record<string, unknown>[];
	type PageType = 'website' | 'article';

	let {
		title,
		description,
		path,
		url,
		type = 'website',
		publishedTime,
		structuredData
	}: {
		title: string;
		description: string;
		path?: string;
		url?: string;
		type?: PageType;
		publishedTime?: string;
		structuredData?: Schema;
	} = $props();

	const canonical = $derived(url ?? absoluteUrl(path ?? '/'));
	const image = $derived(absoluteUrl(site.image));
	const schemaJson = $derived(
		structuredData ? JSON.stringify(structuredData).replace(/</g, '\\u003c') : undefined
	);
</script>

<svelte:head>
	<title>{title}</title>
	<meta name="description" content={description} />
	<meta name="robots" content="index,follow,max-image-preview:large" />
	<link rel="canonical" href={canonical} />
	<meta property="og:type" content={type} />
	<meta property="og:locale" content="en_US" />
	<meta property="og:site_name" content={site.name} />
	<meta property="og:title" content={title} />
	<meta property="og:description" content={description} />
	<meta property="og:url" content={canonical} />
	<meta property="og:image" content={image} />
	<meta property="og:image:width" content={String(site.imageWidth)} />
	<meta property="og:image:height" content={String(site.imageHeight)} />
	<meta property="og:image:alt" content={site.imageAlt} />
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content={title} />
	<meta name="twitter:description" content={description} />
	<meta name="twitter:image" content={image} />
	<meta name="twitter:image:alt" content={site.imageAlt} />
	{#if publishedTime}
		<meta property="article:published_time" content={publishedTime} />
	{/if}
</svelte:head>

{#if schemaJson}
	<svelte:element this={'script'} type="application/ld+json">{schemaJson}</svelte:element>
{/if}
