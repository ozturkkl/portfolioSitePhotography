<script lang="ts">
	import { page } from '$app/state';
	import { site } from '$lib/data/site';

	let { title, description }: { title: string; description: string } = $props();
	const canonical = $derived(site.url + page.url.pathname);
</script>

<svelte:head>
	<title>{title}</title>
	<meta name="description" content={description} />
	<link rel="canonical" href={canonical} />
	<meta property="og:type" content="website" />
	<meta property="og:site_name" content={site.photographyName} />
	<meta property="og:title" content={title} />
	<meta property="og:description" content={description} />
	<meta property="og:url" content={canonical} />
	<meta property="og:image" content="{site.url}/images/hero.jpg" />
	<meta name="twitter:card" content="summary_large_image" />
</svelte:head>
