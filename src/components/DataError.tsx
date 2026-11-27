type DataErrorProps = {
  title?: string;
  message?: string;
  onRetry?: () => void;
  isRetrying?: boolean;
  className?: string;
};

export default function DataError({
  title = "A moment of interruption",
  message = "We couldn’t load this selection. Please try again.",
  onRetry,
  isRetrying = false,
  className = "",
}: DataErrorProps) {
  return (
    <div
      role="alert"
      className={`flex min-h-[40dvh] w-full flex-col items-center justify-center gap-6 px-6 py-16 text-center font-body text-main ${className}`}
    >
      <span
        aria-hidden="true"
        className="flex h-16 w-16 items-center justify-center rounded-full border border-border font-headline text-3xl"
      >
        !
      </span>
      <div className="flex max-w-sm flex-col items-center gap-3">
        <p className="text-[10px] uppercase tracking-[.25em] text-muted">
          LUME / Unable to load
        </p>
        <h2 className="font-headline text-3xl sm:text-4xl">{title}</h2>
        <p className="text-sm font-light leading-relaxed text-muted">
          {message}
        </p>
      </div>
      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          disabled={isRetrying}
          aria-busy={isRetrying}
          className="min-w-40 cursor-pointer border border-main bg-main px-6 py-4 text-xs uppercase tracking-[.2em] text-main2 transition-colors hover:bg-surface2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-main disabled:cursor-wait disabled:opacity-50"
        >
          {isRetrying ? "Trying again…" : "Try again"}
        </button>
      )}
    </div>
  );
}
