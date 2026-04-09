import { cn } from "@/lib/utils";
import type { ReactNode } from "react";
import { BottomNav } from "./BottomNav";

interface LayoutProps {
  children: ReactNode;
  header?: ReactNode;
  className?: string;
  noPadding?: boolean;
}

export function Layout({
  children,
  header,
  className,
  noPadding,
}: LayoutProps) {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      {header && (
        <header
          className="sticky top-0 z-40 border-b border-border shadow-sm"
          style={{ background: "oklch(0.84 0.05 38)" }}
        >
          <div className="max-w-screen-sm mx-auto">{header}</div>
        </header>
      )}
      <main
        className={cn(
          "flex-1 max-w-screen-sm mx-auto w-full",
          !noPadding && "pb-24",
          className,
        )}
      >
        {children}
      </main>
      <BottomNav />
    </div>
  );
}
