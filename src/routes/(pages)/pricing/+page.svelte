<script lang="ts">
	import { resolve } from '$app/paths';
	import PricingCarousel from '$lib/components/PricingCarousel.svelte';
	import PageContainer from '$lib/components/ui/PageContainer.svelte';
	import SectionHeading from '$lib/components/ui/SectionHeading.svelte';
	import { defaultPackageId } from '$lib/data/pricing';
	import PageMeta from '$lib/components/PageMeta.svelte';
</script>

<PageMeta
	title="Chicago Photography Packages and Pricing | Ilayda Turkmen"
	description="Compare wedding, engagement, couples and family photography packages in Chicago, including coverage, edited photo counts and delivery times."
/>

<PageContainer>
	<SectionHeading
		title="Packages & pricing"
		subtitle="Every session is tailored to you. Choose a starting point, and we'll craft something beautiful together."
	/>

	<PricingCarousel class="bleed-gutter" />

	<p class="text-body-muted mx-auto mt-8 max-w-3xl text-center md:mt-16">
		Custom packages available for elopements and commercial work.
		<a href={`${resolve('/contact')}?package=${defaultPackageId}`} class="link-accent">Get in touch</a>
		to discuss your vision.
	</p>
</PageContainer>
