import Link from "next/link";

export default function NavBar() {
  return (
    <nav className="bg-zinc-800 px-8 py-3 dark:bg-zinc-950">
      <div className="mx-auto flex max-w-2xl items-center gap-6">
        <Link
          href="/"
          className="font-bold text-white hover:text-zinc-300"
        >
          Todo App
        </Link>
        <Link
          href="/about"
          className="text-sm text-zinc-300 hover:text-white"
        >
          About
        </Link>
      </div>
    </nav>
  );
}
