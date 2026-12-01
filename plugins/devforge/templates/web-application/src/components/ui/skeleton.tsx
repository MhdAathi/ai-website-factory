// Loading placeholder. Pulse is dropped automatically for people who prefer reduced motion.
export function Skeleton({ className = "" }: { className?: string }) {
  return <div aria-hidden="true" className={`animate-pulse rounded-control bg-line motion-reduce:animate-none ${className}`} />;
}
