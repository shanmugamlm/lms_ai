import Link from "next/link";

export default function NavBar() {
  return (
    <nav className="bg-gray-900 text-white px-6 py-4 flex gap-6 items-center">
      <Link href="/" className="font-bold text-lg">CodeReview Bot</Link>
      <Link href="/" className="hover:text-blue-300">Dashboard</Link>
      <Link href="/repositories" className="hover:text-blue-300">Repositories</Link>
    </nav>
  );
}
