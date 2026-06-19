import Link from "next/link";
import { cn } from "@/lib/utils";

export function Logo({
  href = "/",
  className,
}: {
  href?: string;
  className?: string;
}) {
  return (
    <Link href={href} className={cn("flex items-center gap-2", className)}>
      <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-600 text-white font-bold">
        M
      </span>
      <span className="text-lg font-bold tracking-tight text-stone-900">
        Market<span className="text-brand-600">SaaS</span>
      </span>
    </Link>
  );
}
