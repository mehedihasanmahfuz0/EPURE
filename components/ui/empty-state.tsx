import { Button } from "@/components/ui/button";
import { SearchX } from "@/components/icons/icons";

interface EmptyStateProps {
  title: string;
  description?: string;
  actionLabel?: string;
  onAction?: () => void;
}

export function EmptyState({ title, description, actionLabel, onAction }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 rounded-lg border border-dashed border-border-strong bg-surface/50 px-6 py-16 text-center">
      <span className="flex h-14 w-14 items-center justify-center rounded-full bg-muted text-ink-muted">
        <SearchX className="h-6 w-6" />
      </span>
      <h2 className="mb-0 !text-xl !font-semibold text-ink">{title}</h2>
      {description && <p className="max-w-sm text-sm leading-6 text-ink-muted">{description}</p>}
      {actionLabel && onAction && (
        <Button variant="outline" size="sm" onClick={onAction} className="mt-1">
          {actionLabel}
        </Button>
      )}
    </div>
  );
}