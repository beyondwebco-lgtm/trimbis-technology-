import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="flex min-h-[68vh] items-center justify-center bg-surface-light px-6 py-24">
      <div className="max-w-lg text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-corporate-blue">
          404 — Page Not Found
        </p>
        <h1 className="mt-4 font-display text-4xl font-bold tracking-tight text-heading sm:text-5xl">
          This page could not be located.
        </h1>
        <p className="mt-4 text-base leading-relaxed text-body">
          The page you are looking for may have moved or does not exist. Return
          to the homepage to explore Trimbis Technology&apos;s services.
        </p>
        <div className="mt-8 flex justify-center">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-sm bg-navy px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-corporate-blue"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Return to Home
          </Link>
        </div>
      </div>
    </section>
  );
}
