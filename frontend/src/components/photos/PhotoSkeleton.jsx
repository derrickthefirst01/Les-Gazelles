export default function PhotoSkeleton({ tall = false, className = '' }) {
  return (
    <div
      className={`relative h-full w-full overflow-hidden rounded-[20px] bg-mist ring-1 ring-navy/5 ${
        tall ? 'sm:col-span-2 sm:row-span-2' : ''
      } ${className}`}
      aria-hidden="true"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-mist via-white to-mist" />
      <div className="absolute inset-0 animate-shimmer bg-gradient-to-r from-transparent via-white/70 to-transparent" />
      <div className="absolute inset-x-4 bottom-4 space-y-2">
        <div className="h-2 w-16 rounded-full bg-navy/10" />
        <div className="h-3 w-3/4 rounded-full bg-navy/10" />
      </div>
    </div>
  );
}
