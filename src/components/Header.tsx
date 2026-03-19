import Link from 'next/link';

export default function Header() {
  return (
    <header className="w-full py-6 px-8 flex justify-between items-center border-b border-gray-200 dark:border-gray-800">
      <Link href="/" className="text-2xl font-bold text-blue-600 dark:text-blue-400">
        خالد.
      </Link>
      <nav className="hidden md:flex gap-6 font-medium">
        <Link href="#projects" className="hover:text-blue-600 transition dark:text-black-400">.</Link>
        <Link href="#about" className="hover:text-blue-600 transition">.</Link>
        <Link href="#contact" className="hover:text-blue-600 transition">.</Link>
      </nav>
    </header>
  );
}