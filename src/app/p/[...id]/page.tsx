import Container from '@/components/container';
import { Suspense } from 'react';
import { Card, CardHeader, CardTitle } from '@/components/ui/card';

const GetUserId = async ({ params }: { params: Promise<{ id: string }> }) => {
  const { id } = await params;
  return (
    <>
      <p>you are viewing {id}</p>
      {id != 'guest' && <p>but im sure it&apos;s just guest</p>}
      <hr className="my-4" />
      <div className="flex flex-col items-center gap-4 sm:flex-row sm:items-start">
        <aside className="sm:order-1">
          <Card className="max-w-sm">
            <img
              className="mx-auto aspect-square object-cover"
              src="https://avatars.githubusercontent.com/u/285938264"
            />
            <CardHeader>
              <CardTitle>Who is this ^^^ ???</CardTitle>
            </CardHeader>
          </Card>
        </aside>
        <article className="flex-1 space-y-4 self-start">
          <section>
            <h2 className="text-2xl font-bold">Information</h2>
            <p>no descriptive text at the moment.</p>
          </section>
          <section>
            <h2 className="text-2xl font-bold">Some other Thingy</h2>
            <p>but i don&apos;t know what.</p>
          </section>
        </article>
      </div>
    </>
  );
};

const ProfilePage = ({ params }: { params: Promise<{ id: string }> }) => {
  return (
    <Container>
      <Suspense fallback={<p>loading...</p>}>
        <GetUserId params={params} />
      </Suspense>
    </Container>
  );
};

export default ProfilePage;
