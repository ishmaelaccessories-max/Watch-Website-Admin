"use client";

import { useFormStatus } from "react-dom";
import { Button } from "@/components/ui/Button";

interface SubmitButtonProps {
  children: React.ReactNode;
  className?: string;
  pendingLabel?: string;
}

export function SubmitButton({
  children,
  className,
  pendingLabel,
}: SubmitButtonProps) {
  const { pending } = useFormStatus();

  return (
    <Button type="submit" className={className} isLoading={pending}>
      {pending && pendingLabel ? pendingLabel : children}
    </Button>
  );
}
