import Link from "next/link";
import { Button } from "@/components/ui/Button";

interface PageHeaderProps {
  title: string;
  description?: string;
  actionHref?: string;
  actionLabel?: string;
}

export function PageHeader({
  title,
  description,
  actionHref,
  actionLabel = "Add New",
}: PageHeaderProps) {
  return (
    <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
      <div className="min-w-0">
        <h1 className="font-display text-xl sm:text-2xl">{title}</h1>
        {description ? (
          <p className="mt-1 text-sm text-muted">{description}</p>
        ) : null}
      </div>
      {actionHref ? (
        <Link href={actionHref} className="w-full shrink-0 sm:w-auto">
          <Button type="button" className="w-full sm:w-auto">
            {actionLabel}
          </Button>
        </Link>
      ) : null}
    </div>
  );
}
