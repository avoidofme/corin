import Link from 'next/link';
import { Button } from './ui/button';

const Header = () => (
  <header className="bg-card">
    <div className="mx-auto flex h-24 w-365 max-w-svw items-center justify-between p-4">
      <Link href="/">
        <h1 className="text-4xl font-bold tracking-widest">corin</h1>
      </Link>
      <nav>
        <Link href="/about">
          <Button className="text-sm" variant="link">
            about
          </Button>
        </Link>
      </nav>
    </div>
  </header>
);

export default Header;
