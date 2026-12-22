<script lang="ts">
	import '../app.css';
	import { staticSrc } from '$lib/utils/static-src';
	import Footer from '$lib/components/layout/Footer.svelte';
	import Header from '$lib/components/layout/Header.svelte';

	let { children } = $props();
</script>

<svelte:head>
	<link rel="icon" type="image/png" sizes="96x96" href={staticSrc('/favicon.png')} />
	<link rel="preconnect" href="https://fonts.googleapis.com" />
	<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="anonymous" />
	<link rel="preconnect" href="https://fonts.cdnfonts.com" crossorigin="anonymous" />
	<link
		href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,400&display=swap"
		rel="stylesheet"
	/>
	<link href="https://fonts.cdnfonts.com/css/perandory" rel="stylesheet" />
</svelte:head>

<div class="flex min-h-svh flex-col">
	<Header />
	<main class="flex flex-1 flex-col">
		{@render children()}
	</main>
	<Footer />
</div>
