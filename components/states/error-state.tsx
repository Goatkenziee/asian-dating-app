export function ErrorState({ message = "Something went wrong." }: { message?: string }) {
  return (
    <div className="flex flex-col items-center justify-center rounded-lg border border-destructive/30 bg-destructive/5 px-6 py-12 text-center">
      <h3 className="text-lg font-medium text-destructive">Error</h3>
      <p className="mt-1 text-sm text-muted-foreground">{message}</p>
    </div>
  );
}