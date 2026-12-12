export default function Loading() {
  return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="rounded-base border-2 border-border bg-secondary-background px-6 py-4 shadow-shadow flex items-center gap-3">
        <div className="animate-spin rounded-full h-6 w-6 border-2 border-ink border-t-accent" />
        <span className="font-pixel font-bold text-ink tracking-wider">
          LOADING_SYSTEM.exe...
        </span>
      </div>
    </div>
  );
} 