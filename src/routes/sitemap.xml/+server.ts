import { navLinks, site } from '$lib/data/site';

export const prerender = true;

export function GET() {
	const paths = ['/', ...navLinks.map((link) => link.href)];
	const urls = paths.map((path) => `<url><loc>${site.url}${path}</loc></url>`);

	return new Response(
		`<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.join('\n')}</urlset>`,
		{ headers: { 'Content-Type': 'application/xml' } }
	);
}
