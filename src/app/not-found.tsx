import Link from "next/link";

export default function NotFound() {
  return (
    <main className="relative isolate grid min-h-dvh place-items-center overflow-hidden px-5 text-center">
      <div>
        <p className="kicker">Page not found</p>
        <h1 className="mt-5 text-4xl font-bold sm:text-5xl">This path doesn&apos;t lead anywhere</h1>
        <p className="mx-auto mt-5 max-w-md text-lg text-muted">
          The page may have moved. Let&apos;s get you back on the path.
        </p>
        <Link href="/" className="btn mt-9">
          Back to the home page
        </Link>
      </div>
    </main>
  );
}
