<script lang="ts">
	import agung2_256 from '$lib/assets/agung2-256.webp';
	import agung2_512 from '$lib/assets/agung2-512.webp';
	import Seo from '$lib/components/Seo.svelte';
	import { page } from '$app/stores';
	import { personSchema, routeUrl, websiteSchema } from '$lib/site';

	const experienceHref = $derived(routeUrl('/experience', $page.url.hostname));
</script>

<Seo
	title="Agung Aryansyah | Backend & AI Engineer"
	description="Personal website of Agung Aryansyah, a Computer Science student from Indonesia focused on backend engineering, artificial intelligence, and open-source software."
	path="/"
	structuredData={[websiteSchema(), personSchema()]}
/>

<div class="stagger-children leading-relaxed text-body">
	<h1 class="sr-only">Agung Aryansyah</h1>
	<img
		src={agung2_512}
		srcset={`${agung2_256} 256w, ${agung2_512} 512w`}
		sizes="128px"
		alt="Portrait of Agung Aryansyah"
		width="512"
		height="512"
		fetchpriority="high"
		decoding="async"
		class="float-left mr-4 h-32 w-32 rounded-lg"
	/>

	<p class="mb-4">
		I am a Computer Science student at
		<a
			href="https://id.wikipedia.org/wiki/Universitas_Brawijaya"
			target="_blank"
			rel="noopener noreferrer"
			class="font-semibold text-link underline decoration-accent decoration-1 underline-offset-2 hover:decoration-link"
			>Universitas Brawijaya</a
		> with a strong interest in backend development, machine learning, and open source software.
	</p>

	<p class="mb-4">
		I started with web and backend work, then moved into
		<a
			href="https://www.instagram.com/is.lab.filkom/"
			target="_blank"
			rel="noopener noreferrer"
			class="font-semibold text-link underline decoration-accent decoration-1 underline-offset-2 hover:decoration-link"
			>intelligent systems</a
		>
		through lab internships. I also completed an
		<a
			href={experienceHref}
			class="font-semibold text-link underline decoration-accent decoration-1 underline-offset-2 hover:decoration-link"
			>AI/ML Engineer Intern at Komdigi</a
		>, building a real-time facial emotion recognition system with deep learning. I currently serve
		as a
		<a
			href={experienceHref}
			class="font-semibold text-link underline decoration-accent decoration-1 underline-offset-2 hover:decoration-link"
			>Teaching Assistant</a
		> for Artificial Neural Network and Data Mining courses, alongside earlier teaching work in algorithms,
		AI, and web development.
	</p>

	<p class="">
		Right now, I'm focused on growing as a backend and AI engineer. Outside of tech, you'll usually
		find me playing chess or listening to way too much music.
	</p>
</div>
