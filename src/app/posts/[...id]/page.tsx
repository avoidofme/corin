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

const PostPage = () => {
  return (
    <Container>
      <div className="flex">
        <article className="flex-2">
          <Card className="mx-auto flex aspect-square max-w-4xl sm:aspect-video">
            <CardHeader className="border-b">
              <header>
                <CardTitle>
                  <h2 className="text-2xl font-bold">Some title here</h2>
                </CardTitle>
                <CardDescription>
                  <p>created at here.</p>
                </CardDescription>
              </header>
            </CardHeader>
            <CardContent className="flex-1 overflow-auto">
              <p>Some text here and there.</p>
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
