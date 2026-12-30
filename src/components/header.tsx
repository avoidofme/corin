import Link from 'next/link';
import { Button } from './ui/button';

const Header = () => (
  <header className="bg-card flex h-24 items-center justify-between p-4">
    <h1 className="text-2xl font-bold tracking-widest">corin</h1>
    <nav>
      <Button className="text-sm" variant="link">
        <Link href="/about">about</Link>
      </Button>
    </nav>
  </header>
);

export default Header;
