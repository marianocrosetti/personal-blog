// Reaction and comment counts of a post, read at build time from giscus
// (the same GitHub Discussion the post page shows). Used by the home list.
// The post page itself gets live counts from the giscus iframe (EngagementBar.astro);
// the home is as fresh as the last build (the deploy workflow also runs daily).
// If giscus does not answer, the counts are 0 and the build goes on.

export type Engagement = { reactions: number; comments: number };

const NONE: Engagement = { reactions: 0, comments: 0 };

export async function getEngagement(slug: string): Promise<Engagement> {
	const params = new URLSearchParams({
		repo: 'marianocrosetti/personal-blog',
		term: `blog/${slug}/`, // giscus "pathname" mapping: the path without the leading slash
		category: 'Announcements',
		number: '0',
		strict: 'true',
		// Its reply count only covers the comments it returns, so ask for many (0 gives a 500).
		last: '100',
	});
	try {
		const res = await fetch(`https://giscus.app/api/discussions?${params}`, {
			signal: AbortSignal.timeout(10_000),
		});
		if (!res.ok) return NONE; // 404 = the post has no discussion yet
		const { discussion } = await res.json();
		return {
			reactions: discussion?.reactionCount ?? 0,
			comments: (discussion?.totalCommentCount ?? 0) + (discussion?.totalReplyCount ?? 0),
		};
	} catch {
		return NONE;
	}
}
