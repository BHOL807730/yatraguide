import { cn, formatCategoryLabel } from "@/lib/utils";

interface CategoryChipProps {
  category: string;
  active?: boolean;
  onClick?: () => void;
  size?: "sm" | "md";
  className?: string;
}

export function CategoryChip({
  category,
  active = false,
  onClick,
  size = "md",
  className,
}: CategoryChipProps) {
  const { label, emoji } = formatCategoryLabel(category);

  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border font-body font-medium transition-smooth whitespace-nowrap",
        size === "sm" ? "px-2.5 py-1 text-xs" : "px-3.5 py-1.5 text-sm",
        active
          ? "border-primary bg-primary text-primary-foreground shadow-xs"
          : "border-border bg-card text-foreground hover:border-primary/40 hover:bg-primary/5",
        className,
      )}
      data-ocid={`category-chip-${category}`}
    >
      <span>{emoji}</span>
      <span>{label}</span>
    </button>
  );
}
