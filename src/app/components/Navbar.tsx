import Link from "next/link";

export function Navbar() {
  return (
    <header className="bg-gray-800 p-4 text-blue-100">
      <nav>
        <Link href="/">Navbar</Link>
      </nav>
    </header>
  );
}
