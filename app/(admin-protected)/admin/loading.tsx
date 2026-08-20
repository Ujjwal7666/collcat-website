export default function AdminLoading() {
  return (
    <div className="max-w-2xl animate-pulse space-y-5" aria-busy="true" aria-label="Loading administration area">
      <div className="h-4 w-32 rounded bg-brand-100" />
      <div className="h-12 w-2/3 rounded bg-brand-100" />
      <div className="h-24 rounded bg-brand-100" />
    </div>
  );
}
