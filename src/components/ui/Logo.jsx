import Image from "next/image";
import Link from "next/link";

export default function Logo({ className = "", onClick, priority = true }) {
  return (
    <Link
      href="/#hero"
      onClick={onClick}
      aria-label="MAÉRA — return to the top"
      className={`relative block size-11 shrink-0 overflow-hidden rounded-full bg-surface focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent md:size-[50px] ${className}`}
    >
      <Image
        src="/logo.png"
        alt="MAÉRA fragrance house"
        fill
        priority={priority}
        sizes="(min-width: 768px) 50px, 44px"
        className="scale-[1.75] object-cover"
      />
    </Link>
  );
}
