import { media } from '$lib/data/media';
import { portfolioPages } from '$lib/data/portfolio';
import { navLinks, site } from '$lib/data/site';
import type { MediaAsset } from '$lib/types/media';

export const prerender = true;

export function GET() {
	const pages = new Map<string, MediaAsset[]>([
		...navLinks.map(({ href }): [string, MediaAsset[]] => [href, []]),
		['/', [media.hero, media.homeAbout, ...media.homeGrid]],
		['/about', [media.about]],
		['/contact', [media.contact]]
	]);
	for (const { path, assets } of portfolioPages) pages.set(path, assets);

	const urls = Array.from(pages, ([path, assets]) => {
		const images = assets
			.filter((asset) => asset.kind === 'image')
			.map(({ src }) => `<image:image><image:loc>${site.url}${src}</image:loc></image:image>`);
		return `<url><loc>${site.url}${path}</loc>${images.join('')}</url>`;
	});

	return new Response(
		`<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">${urls.join('\n')}</urlset>`,
		{ headers: { 'Content-Type': 'application/xml' } }
	);
}
