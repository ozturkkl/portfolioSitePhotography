import { media } from './media';

const { categories, couples, media: gallery } = media.portfolio;

const defaultCategory = categories.includes('couples') ? 'couples' : categories[0];

export const portfolioPages = categories.map((category) => {
	const slug = category === defaultCategory ? '' : category.replace(/\s+/g, '-');
	const assets = category === 'couples'
		? couples.flatMap((couple) => [...couple.media, ...(couple.slider ?? [])])
		: gallery.filter((asset) => asset.category === category);
	const label = category[0].toUpperCase() + category.slice(1);

	return {
		category,
		slug,
		path: `/portfolio${slug ? '/' + encodeURIComponent(slug) : ''}` as const,
		assets,
		label
	};
});
