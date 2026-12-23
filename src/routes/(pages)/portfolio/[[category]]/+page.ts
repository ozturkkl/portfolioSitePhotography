import { error } from '@sveltejs/kit';
import { portfolioPages } from '$lib/data/portfolio';
import type { PageLoad } from './$types';

export const load: PageLoad = ({ params }) => {
	const index = portfolioPages.findIndex((item) => item.slug === (params.category ?? ''));
	if (index === -1) error(404, 'Category not found');
	return { index };
};
