import Container from '@/components/container';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { eq } from 'drizzle-orm';
import { db } from '@/lib/db';
import { posts } from '@/lib/db/schema';
import { notFound } from 'next/navigation';
import Link from 'next/link';

export const instant = false;

const PostPage = async ({ params }: { params: Promise<{ id: string }> }) => {
  const data = await params;

  const id = parseInt(data.id);

  if (!id) notFound();

  let post: typeof posts.$inferSelect;
  try {
    [post] = await db.select().from(posts).where(eq(posts.id, id));
  } catch (err) {
    console.error(err);
    notFound();
  }

  if (!post) notFound();

  return (
    <Container>
      <Link href="/posts">
        <Button className="mb-4 w-full">Back to posts</Button>
      </Link>
      <div className="flex">
        <article className="flex-2">
          <Card className="mx-auto flex aspect-square max-w-4xl sm:aspect-video">
            <CardHeader className="border-b">
              <header>
                <CardTitle>
                  <h2 className="text-2xl font-bold">{post.title}</h2>
                </CardTitle>
                <CardDescription>
                  <p>{post.createdAt.toLocaleString()}</p>
                </CardDescription>
              </header>
            </CardHeader>
            <CardContent className="flex-1 overflow-auto text-base">
              <p>{post.content.trim()}</p>
            </CardContent>
            <CardFooter>
              <Button>upvote</Button>
              <Button>downvote</Button>
            </CardFooter>
          </Card>
        </article>
        <aside className="bg-card hidden flex-1 lg:block">
          <section className="p-4">
            <h2 className="text-2xl font-bold">Write a comment</h2>
          </section>
        </aside>
      </div>
      <section className="mt-12">
        <h2 className="text-2xl font-bold">Comments</h2>
        <div>Maybe comment here</div>
      </section>
    </Container>
  );
};

export default PostPage;
