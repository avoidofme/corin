import Container from '@/components/container';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

const NotFound = () => (
  <Container className="items-center justify-center">
    <header className="relative -top-12 text-center">
      <p>The page you are trying to view is</p>
      <h1 className="text-6xl font-bold tracking-tight">Not found</h1>
      <p className="text-start">Looks like you are lost.</p>
      <hr className="my-2" />
      <Link href="/">
        <Button className="mx-5 w-[calc(100%-2.5rem)]" size="lg">
          Back to home
        </Button>
      </Link>
    </header>
  </Container>
);

export default NotFound;
