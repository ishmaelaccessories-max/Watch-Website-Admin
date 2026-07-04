"use client";

import { cn } from "@/lib/utils/cn";

interface DeleteButtonProps {
  action: () => Promise<void>;
  label?: string;
  className?: string;
}

export function DeleteButton({
  action,
  label = "Delete",
  className,
}: DeleteButtonProps) {
  return (
    <form
      action={action}
      onSubmit={(e) => {
        if (!confirm("Are you sure you want to delete this item?")) {
          e.preventDefault();
        }
      }}
    >
      <button
        type="submit"
        className={cn("text-xs text-red-400 hover:underline", className)}
      >
        {label}
      </button>
    </form>
  );
}
