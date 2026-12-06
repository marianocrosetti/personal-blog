import type { CollectionEntry } from 'astro:content';

/** Minutes to read, Medium-style (~265 words per minute). */
export function readingTime(post: CollectionEntry<'blog'>): number {
	const words = (post.body ?? '').split(/\s+/).filter(Boolean).length;
	return Math.max(1, Math.round(words / 265));
}

/** List thumbnail: the `thumbnail` frontmatter field, or else the first image of the post body. */
export function thumbnail(post: CollectionEntry<'blog'>): string | undefined {
	if (post.data.thumbnail) return post.data.thumbnail;
	const body = post.body ?? '';
	// Whichever comes first in the text: an <img src="..."> or a Markdown ![](...) image.
	const match = body.match(/<img[^>]+src="([^"]+)"|!\[[^\]]*\]\(([^)\s]+)/);
	return match?.[1] ?? match?.[2];
}

export function formatDate(date: Date): string {
	return date.toLocaleDateString('en-us', { year: 'numeric', month: 'short', day: 'numeric' });
}
