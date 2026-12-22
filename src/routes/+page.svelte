<script lang="ts">
	import HeroLanding from '$lib/components/HeroLanding.svelte';
	import HomeAbout from '$lib/components/HomeAbout.svelte';
	import HomeAlbum from '$lib/components/HomeAlbum.svelte';
	import { media } from '$lib/data/media';
	import PageMeta from '$lib/components/PageMeta.svelte';
	import { site } from '$lib/data/site';

	const structuredData = {
		'@context': 'https://schema.org',
		'@type': 'WebSite',
		name: site.photographyName,
		url: site.url,
		author: {
			'@type': 'Person',
			name: site.name,
			jobTitle: 'Photographer',
			url: site.url + '/about',
			sameAs: [site.contact.instagramUrl]
		}
	};
</script>

<PageMeta
	title="Ilayda Turkmen | Chicago Photographer"
	description="Explore candid wedding, engagement, couples and family photography in Chicago by Ilayda Turkmen. Browse her portfolio, view pricing and inquire about a session."
/>

<svelte:head>
	{@html `<script type="application/ld+json">${JSON.stringify(structuredData)}</script>`}
</svelte:head>

<HeroLanding asset={media.hero} />
<HomeAbout asset={media.homeAbout} />
<HomeAlbum assets={media.homeGrid} />
