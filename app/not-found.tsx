import Link from "next/link";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-6 text-center">
      <span className="flex h-16 w-16 items-center justify-center rounded-full bg-primary-100 text-2xl font-extrabold text-primary-700">
        404
      </span>
      <h1 className="mt-6 text-2xl font-bold text-ink sm:text-3xl">Page not found</h1>
      <p className="mt-2 max-w-sm text-sm text-ink/60">
        The page you&apos;re looking for doesn&apos;t exist or may have moved.
      </p>
      <Link href="/" className="mt-6">
        <Button>Back to Home</Button>
      </Link>
    </div>
  );
}
