// LoadingSpinner — full-page or inline spinner
export function LoadingSpinner({ size = 'md' }) {
  const s = { sm: 'w-5 h-5', md: 'w-8 h-8', lg: 'w-12 h-12' }[size];
  return (
    <div className="flex justify-center items-center py-12">
      <div className={`${s} border-4 border-border border-t-accent rounded-full animate-spin`} />
    </div>
  );
}

// SkeletonCard — pulsing placeholder while products load
export function SkeletonCard() {
  return (
    <div className="bg-white border border-border rounded-xl overflow-hidden">
      <div className="skeleton h-52 w-full" />
      <div className="p-3 space-y-2">
        <div className="skeleton h-4 w-3/4 rounded" />
        <div className="skeleton h-3 w-1/2 rounded" />
        <div className="skeleton h-4 w-1/3 rounded" />
        <div className="skeleton h-8 w-full rounded-lg mt-3" />
      </div>
    </div>
  );
}

export default LoadingSpinner;
