// @ts-check

import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import rehypeRaw from 'rehype-raw';
import rehypeFigcaptionMath from './src/lib/rehype-figcaption-math.mjs';

// https://astro.build/config
export default defineConfig({
	site: 'https://new.blog.marianocrosetti.com',
	integrations: [mdx(), sitemap()],
	markdown: {
		remarkPlugins: [remarkMath],
		// rehype-raw parses the hand-written <figure> HTML so captions can hold $...$ math too.
		rehypePlugins: [rehypeRaw, rehypeFigcaptionMath, rehypeKatex],
	},
	// Single-page home: old section URLs go back to it.
	redirects: {
		'/about': '/',
		'/blog': '/',
	},
});
