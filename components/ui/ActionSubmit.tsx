"use client";

import { useFormStatus } from "react-dom";
import { cn } from "@/lib/utils/cn";

interface ActionSubmitProps {
  children: React.ReactNode;
  pendingLabel?: string;
  className?: string;
}

/** Text/link-style submit button with loading state for server-action forms */
export function ActionSubmit({
  children,
  pendingLabel,
  className,
}: ActionSubmitProps) {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className={cn(
        "cursor-pointer disabled:cursor-not-allowed disabled:opacity-50",
        className
      )}
    >
      {pending ? pendingLabel ?? "Saving..." : children}
    </button>
  );
}
