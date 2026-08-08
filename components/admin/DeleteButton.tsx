"use client";

import { useFormStatus } from "react-dom";
import { cn } from "@/lib/utils/cn";

interface DeleteButtonProps {
  action: () => Promise<void>;
  label?: string;
  className?: string;
}

function DeleteSubmit({
  label,
  className,
}: {
  label: string;
  className?: string;
}) {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className={cn(
        "cursor-pointer text-xs text-red-400 hover:underline disabled:cursor-not-allowed disabled:opacity-50",
        className
      )}
    >
      {pending ? "Deleting..." : label}
    </button>
  );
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
      <DeleteSubmit label={label} className={className} />
    </form>
  );
}
