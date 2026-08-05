<script lang="ts">
	export let src: string;
	export let alt = '';
	export let className = '';
</script>

<picture class={className}>
	<img {src} {alt} loading="lazy" decoding="async" {...$$restProps} />
</picture>
