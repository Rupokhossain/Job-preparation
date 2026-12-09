import Link from "next/link";

export default function HomePage() {
  return (
    <main className="p-10 max-w-xl mx-auto space-y-4">
      <h1 className="text-2xl font-bold">React & Next.js Interview Practice</h1>
      <div className="flex flex-col gap-3">
        <Link href="/state-trap" className="p-3 border rounded hover:bg-gray-100">
          ১. useState Batching & Functional Update
        </Link>
        <Link href="/search-debounce" className="p-3 border rounded hover:bg-gray-100">
          ২. useEffect Cleanup & Debounce Search
        </Link>
        <Link href="/tasks" className="p-3 border rounded hover:bg-gray-100">
          ৩. Server Component vs Client Component
        </Link>
      </div>
    </main>
  );
}