import Link from 'next/link';
import { Button } from './ui/button';

const Header = () => (
  <header className="bg-card">
    <div className="mx-auto flex h-24 w-365 max-w-svw items-center justify-between p-4">
      <h1 className="text-4xl font-bold tracking-widest">corin</h1>
      <nav>
        <Button className="text-sm" variant="link">
          <Link href="/about">about</Link>
        </Button>
      </nav>
    </div>
  </header>
);

export default Header;
