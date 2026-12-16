export function PageLoader() {
  return (
    <div
      className="grid min-h-dvh place-items-center bg-slate-100"
      role="status"
      aria-live="polite"
    >
      <div className="h-8 w-8 animate-spin rounded-full border-4 border-slate-300 border-t-blue-600" />
    </div>
  );
}