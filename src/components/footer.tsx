import Link from 'next/link';
import { Button } from './ui/button';

const Footer = () => (
  <footer className="bg-card flex h-24 flex-col items-center p-4">
    <h3 className="text-xl font-bold">corin</h3>
    <Link href="https://github.com/avoidofme/corin" target="_blank">
      <Button variant="link" size="lg">
        source code
      </Button>
    </Link>
  </footer>
);

export default Footer;
