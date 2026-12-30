import Container from '@/components/container';
import { Suspense } from 'react';

const GetUserId = async ({ params }: { params: Promise<{ id: string }> }) => {
  const { id } = await params;
  return (
    <>
      <p>you are viewing {id}</p>
      {id != 'guest' && <p>but im sure it&apos;s just guest</p>}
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
