import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <section
      aria-labelledby="not-found-title"
      className="flex min-h-[65dvh] flex-col items-center justify-center px-2 py-16 text-center text-main sm:py-24"
    >
      <p className="font-body text-[10px] uppercase tracking-[.3em] text-muted sm:text-xs">
        LUME / Page not found
      </p>
      <p
        aria-hidden="true"
        className="my-4 font-headline text-[7rem] font-light leading-none tracking-tight sm:text-[11rem]"
      >
        404
      </p>
      <span aria-hidden="true" className="mb-8 h-px w-16 bg-border" />
      <h1
        id="not-found-title"
        className="font-headline text-3xl leading-tight sm:text-5xl"
      >
        A little off the beaten path.
      </h1>
      <p className="mt-4 max-w-sm font-body text-sm font-light leading-relaxed text-muted">
        The page you’re looking for may have moved or no longer exists.
        Find your way back to the collection.
      </p>
      <div className="mt-9 flex w-full max-w-md flex-col gap-3 sm:flex-row">
        <Link
          to="/collection"
          className="flex-1 border border-main bg-main px-6 py-4 font-body text-[11px] uppercase tracking-[.18em] text-main2 transition-colors hover:bg-surface2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-main"
        >
          Explore collection
        </Link>
        <Link
          to="/"
          className="flex-1 border border-border px-6 py-4 font-body text-[11px] uppercase tracking-[.18em] transition-colors hover:border-main hover:bg-bg2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-main"
        >
          Back to home
        </Link>
      </div>
    </section>
  );
}
