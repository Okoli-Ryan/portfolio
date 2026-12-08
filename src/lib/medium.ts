export interface Post {
  readonly title: string;
  readonly href: string;
  readonly date: string;
  readonly cover: string | undefined;
}

function tag(item: string, name: string): string {
  const match = item.match(new RegExp(String.raw`<${name}>(?:<!\[CDATA\[)?([\s\S]*?)(?:\]\]>)?</${name}>`));
  return match?.[1]?.trim() ?? '';
}

/**
 * Runs at build time (static export), so new posts appear with the next deploy. A failed fetch fails
 * the build on purpose: the last good deploy stays up instead of one with an empty blog.
 */
export async function latestPosts(feed: string, count: number): Promise<readonly Post[]> {
  const response = await fetch(feed);
  if (!response.ok) throw new Error(`Medium feed returned ${response.status}`);
  const items = (await response.text()).split('<item>').slice(1, count + 1);
  if (items.length === 0) throw new Error('Medium feed has no posts');

  const format = new Intl.DateTimeFormat('en-GB', { dateStyle: 'medium', timeZone: 'UTC' });
  return items.map((item) => ({
    title: tag(item, 'title'),
    href: tag(item, 'link').split('?')[0] ?? '',
    date: format.format(new Date(tag(item, 'pubDate'))),
    // the feed ends each post with a tracking pixel on medium.com: only take real CDN images
    cover: item.match(/<img[^>]+src="(https:\/\/cdn-images-1\.medium\.com\/[^"]+)"/)?.[1],
  }));
}
