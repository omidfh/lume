type LoadingProps = {
  message?: string;
  className?: string;
};

export default function Loading({
  message = "Loading your selection",
  className = "",
}: LoadingProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={`flex min-h-[40dvh] w-full flex-col items-center justify-center gap-6 px-6 py-16 text-main ${className}`}
    >
      <div aria-hidden="true" className="relative flex h-20 w-20 items-center justify-center">
        <span className="absolute inset-0 rounded-full border border-border" />
        <span className="absolute inset-0 rounded-full border border-transparent border-t-main motion-safe:animate-spin" />
        <span className="font-headline text-3xl font-light">L</span>
      </div>
      <div className="flex flex-col items-center gap-2 text-center">
        <p className="font-headline text-2xl tracking-[.2em]">LUME</p>
        <p className="font-body text-[10px] font-light uppercase leading-relaxed tracking-[.2em] text-muted sm:text-xs">
          {message}
        </p>
      </div>
    </div>
  );
}
