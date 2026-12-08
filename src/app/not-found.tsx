import Link from "next/link";
import { Nav } from "@/components/Nav";

// Framer had no custom 404; this one follows the site styling.
export default function NotFound() {
  return (
    <div className="flex min-h-dvh flex-col items-center gap-10 px-5 py-5">
      <div className="sticky top-2.5 z-30 hidden w-full tablet:flex">
        <Nav />
      </div>
      <div className="flex flex-1 flex-col items-center justify-center gap-5 text-center">
        <h1 className="text-h2">This page wandered off</h1>
        <p className="text-body">The link may be broken, or the page may have moved.</p>
        <Link href="/" className="rounded-[20px] bg-black px-[18px] py-2 font-display text-light-blue">
          Back home
        </Link>
      </div>
    </div>
  );
}
