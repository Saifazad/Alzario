import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen grid place-items-center bg-ink text-center px-6">
      <div>
        <p className="font-display text-[8rem] leading-none text-gold">404</p>
        <h1 className="font-display text-3xl text-white mt-2">Page not found</h1>
        <p className="text-white/60 mt-3 max-w-sm mx-auto">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <Link href="/" className="btn btn-gold mt-7">
          <ArrowLeft size={16} /> Back to Home
        </Link>
      </div>
    </div>
  );
}
