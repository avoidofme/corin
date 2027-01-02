import Container from '@/components/container';
import { Button } from '@/components/ui/button';
import { db } from '@/lib/db';
import { posts } from '@/lib/db/schema';
import Link from 'next/link';

export const instant = false;

const PostsPage = async () => {
  let allPosts: (typeof posts.$inferSelect)[] = [];
  try {
    allPosts = await db.select().from(posts);
  } catch (err) {
    console.error(err);
  }

  return (
    <Container className="gap-4">
      <header>
        <h1 className="text-4xl font-bold">Posts</h1>
      </header>
      {allPosts.length === 0 ? (
        <p>no post yet.</p>
      ) : (
        allPosts.map((post) => (
          <section
            key={post.id}
            className="hover:border-accent transitionn-color border duration-200"
          >
            <Link href={`/posts/${post.id}`}>
              <Button
                className="group min-h-24 w-full flex-col items-start justify-start"
                variant="secondary"
              >
                <h2 className="transition-color group-hover:text-accent text-lg font-bold duration-200">
                  {post.title}
                </h2>
                <p className="flex max-w-full break-after-all flex-wrap text-sm wrap-break-word whitespace-normal">
                  {post.content.length > 50
                    ? post.content.trim().slice(undefined, 50) + '...'
                    : post.content.trim()}
                </p>
                <p className="text-muted-foreground my-auto">{post.createdAt.toLocaleString()}</p>
              </Button>
            </Link>
          </section>
        ))
      )}
    </Container>
  );
};

export default PostsPage;
