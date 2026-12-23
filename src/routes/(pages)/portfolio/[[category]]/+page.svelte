<script lang="ts">
	import CoupleSection from '$lib/components/CoupleSection.svelte';
	import GalleryGrid from '$lib/components/GalleryGrid.svelte';
	import Button from '$lib/components/ui/Button.svelte';
	import PageContainer from '$lib/components/ui/PageContainer.svelte';
	import SectionHeading from '$lib/components/ui/SectionHeading.svelte';
	import { media } from '$lib/data/media';
	import PageMeta from '$lib/components/PageMeta.svelte';
	import { resolve } from '$app/paths';
	import { portfolioPages } from '$lib/data/portfolio';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	const active = $derived(portfolioPages[data.index]);
	let filterGroup = $state<HTMLDivElement | null>(null);

	function handleFilterKeydown(event: KeyboardEvent) {
		if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;

		const links = filterGroup?.querySelectorAll('a');
		if (!links?.length) return;

		const focusedIndex = [...links].findIndex((link) => link === document.activeElement);
		if (focusedIndex === -1) return;

		event.preventDefault();
		const delta = event.key === 'ArrowRight' ? 1 : -1;
		const nextIndex = (focusedIndex + delta + links.length) % links.length;
		links[nextIndex].focus();
		links[nextIndex].click();
	}
</script>

<PageMeta
	title={`${active.label} Photography | Ilayda Turkmen`}
	description={`Explore ${active.category} photography by Chicago photographer Ilayda Turkmen.`}
	image={active.assets.find((asset) => asset.kind === 'image')?.src}
/>

<PageContainer>
	<SectionHeading title="A collection of stories" />

	<div
		bind:this={filterGroup}
		class="-mx-3 mb-6 flex flex-wrap justify-center gap-1 md:mx-0 md:mb-12 md:gap-4"
		role="toolbar"
		aria-label="Filter gallery by category"
	>
		{#each portfolioPages as item (item.slug)}
			<Button
				variant="tab"
				href={resolve(item.path)}
				data-sveltekit-noscroll
				data-sveltekit-keepfocus
				class="max-sm:px-2 max-sm:py-1.5 max-sm:text-xs max-sm:tracking-[0.12em]"
				active={active === item}
				aria-current={active === item ? 'page' : undefined}
				onkeydown={handleFilterKeydown}
			>
				{item.category}
			</Button>
		{/each}
	</div>

	{#if active.category === 'couples'}
		{#each media.portfolio.couples as couple (couple.id)}
			<CoupleSection {couple} />
		{/each}
	{:else}
		<GalleryGrid assets={active.assets} lightbox />
	{/if}
</PageContainer>
