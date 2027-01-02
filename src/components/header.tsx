import Link from 'next/link';
import { Button } from './ui/button';

const navItems: {
  name: string;
  url: string;
}[] = [
  {
    name: 'posts',
    url: '/posts',
  },
  {
    name: 'profile',
    url: '/p',
  },
];

const Header = () => (
  <header className="bg-card">
    <div className="mx-auto flex h-24 w-365 max-w-svw items-center justify-between p-4">
      <Link href="/">
        <h1 className="text-4xl font-bold tracking-widest">corin</h1>
      </Link>
      <nav>
        <ul className="flex gap-2">
          {navItems.map((item) => (
            <li key={item.name}>
              <Link href={item.url}>
                <Button className="text-sm" variant="link" size="lg">
                  {item.name}
                </Button>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  </header>
);

export default Header;
