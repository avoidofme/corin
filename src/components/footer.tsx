import Link from 'next/link';

const Footer = () => (
  <footer className="bg-card flex h-24 flex-col items-center p-4">
    <h2 className="text-lg font-bold">corin</h2>
    <Link href="https://github.com/avoidofme/corin" target="_blank">
      source code
    </Link>
  </footer>
);

export default Footer;
