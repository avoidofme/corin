import Link from 'next/link';
import { Button } from './ui/button';

const Footer = () => (
  <footer className="bg-card flex h-24 flex-col items-center p-4">
    <h3 className="text-lg font-bold">corin</h3>
    <Button variant="link">
      <Link href="https://github.com/avoidofme/corin" target="_blank">
        source code
      </Link>
    </Button>
  </footer>
);

export default Footer;
