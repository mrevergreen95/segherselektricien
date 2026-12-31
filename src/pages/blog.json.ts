import { getCollection } from 'astro:content';

export async function GET() {
  const posts = (await getCollection('blog')).sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
  return new Response(
    JSON.stringify(
      posts.map((p) => ({
        slug: p.slug,
        title: p.data.title,
        description: p.data.description,
        pubDate: p.data.pubDate.toISOString(),
        category: p.data.category,
        readingTime: Math.max(1, Math.ceil(p.body.split(/\s+/).length/220)),
      }))
    ),
    { headers: { 'Content-Type': 'application/json' } }
  );
}
