import type { CollectionEntry } from 'astro:content';

/** Minutes to read, Medium-style (~265 words per minute). */
export function readingTime(post: CollectionEntry<'blog'>): number {
	const words = (post.body ?? '').split(/\s+/).filter(Boolean).length;
	return Math.max(1, Math.round(words / 265));
}

/** First image of the post body (Markdown or <img>), used as the list thumbnail. */
export function firstImage(post: CollectionEntry<'blog'>): string | undefined {
	const body = post.body ?? '';
	const match = body.match(/<img[^>]+src="([^"]+)"/) ?? body.match(/!\[[^\]]*\]\(([^)\s]+)/);
	return match?.[1];
}

export function formatDate(date: Date): string {
	return date.toLocaleDateString('en-us', { year: 'numeric', month: 'short', day: 'numeric' });
}

export function tagLabel(tag: string): string {
	return tag
		.split('-')
		.map((w) => w.charAt(0).toUpperCase() + w.slice(1))
		.join(' ');
}
