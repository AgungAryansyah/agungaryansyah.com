<script lang="ts">
	export let src: string;
	export let alt = '';
	export let width: number;
	export let height: number;
	export let className = '';
</script>

<picture class={className}>
	<img {src} {alt} {width} {height} loading="lazy" decoding="async" {...$$restProps} />
</picture>

<style>
	img {
		width: auto;
		height: auto;
		max-width: 100%;
	}
</style>
