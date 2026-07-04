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
    <div className="mb-6 flex flex-wrap items-start justify-between gap-4">
      <div>
        <h1 className="font-display text-2xl">{title}</h1>
        {description ? (
          <p className="mt-1 text-sm text-muted">{description}</p>
        ) : null}
      </div>
      {actionHref ? (
        <Link href={actionHref}>
          <Button type="button">{actionLabel}</Button>
        </Link>
      ) : null}
    </div>
  );
}
