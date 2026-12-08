import { profile } from '@/content/profile';
import { latestPosts } from '@/lib/medium';

export async function Blog() {
  const posts = await latestPosts(profile.mediumFeed, 3);
  return (
    <section className="section" id="blog" aria-labelledby="blog-h">
      <div className="wrap">
        <div className="section-head">
          <h2 id="blog-h">Blog posts.</h2>
        </div>
        <ul className="grid grid--top blog__list">
          {posts.map((post) => (
            <li className="span-4" key={post.href}>
              <a className="blog__post" href={post.href} rel="noopener noreferrer" target="_blank">
                <span className="shot blog__cover">
                  {post.cover ? (
                    // eslint-disable-next-line @next/next/no-img-element -- static export, remote Medium image
                    <img className="il" src={post.cover} alt="" width={800} height={450} loading="lazy" />
                  ) : null}
                </span>
                <h3>{post.title}</h3>
                <span className="muted">{post.date}</span>
              </a>
            </li>
          ))}
        </ul>
        <a className="link blog__all" href={profile.medium} rel="noopener noreferrer" target="_blank">All posts on Medium</a>
      </div>
    </section>
  );
}
