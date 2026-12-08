import Image from "next/image";
import Link from "next/link";

/**
 * Framer `back button` (fAOX44iXE), variant `blue` — docs/components.md §4.1.
 * Blue-gray pill (padding 5×10, radius 20) with the back-arrow icon; on hover it expands
 * to reveal the "Back" label (spring-like 0.4s).
 */
export function BackButton({ href = "/" }: { href?: string }) {
  return (
    <Link
      href={href}
      aria-label="Back"
      className="group flex w-fit items-center overflow-hidden rounded-[20px] bg-blue-gray px-2.5 py-[5px]"
    >
      <Image src="/icons/back-button-black.svg" alt="" width={24} height={17} />
      <span className="max-w-0 overflow-hidden whitespace-nowrap text-body !text-black opacity-0 transition-all duration-400 ease-[cubic-bezier(.34,1.3,.64,1)] group-hover:ml-2.5 group-hover:max-w-[60px] group-hover:opacity-100">
        Back
      </span>
    </Link>
  );
}
