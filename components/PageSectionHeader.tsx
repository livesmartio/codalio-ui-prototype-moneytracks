import { Link } from "react-router-dom";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "./ui/breadcrumb";
import { Button } from "./ui/button";

type BreadcrumbEntry = {
  label: string
  href: string
}

type PageSectionHeaderProps = {
  title: string
  description?: string
  actionLabel?: string
  onActionClick?: () => void
  breadcrumbs?: BreadcrumbEntry[]
}

export default function PageSectionHeader({
  title,
  description,
  actionLabel,
  onActionClick,
  breadcrumbs = [],
}: PageSectionHeaderProps) {
  return (
    <div className="space-y-3">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-2">
          {breadcrumbs.length > 0 ? (
            <Breadcrumb>
              <BreadcrumbList>
                {breadcrumbs.map((crumb, index) => (
                  <div key={crumb.label} className="flex items-center gap-2">
                    <BreadcrumbItem>
                      {index === breadcrumbs.length - 1 ? (
                        <BreadcrumbPage>{crumb.label}</BreadcrumbPage>
                      ) : (
                        <BreadcrumbLink asChild>
                          <Link to={crumb.href}>{crumb.label}</Link>
                        </BreadcrumbLink>
                      )}
                    </BreadcrumbItem>
                    {index < breadcrumbs.length - 1 ? <BreadcrumbSeparator /> : null}
                  </div>
                ))}
              </BreadcrumbList>
            </Breadcrumb>
          ) : null}
          <h1 className="text-xl font-semibold tracking-tight text-foreground">{title}</h1>
          {description ? <p className="text-sm text-muted-foreground">{description}</p> : null}
        </div>
        {actionLabel ? <Button onClick={onActionClick}>{actionLabel}</Button> : null}
      </div>
    </div>
  )
}