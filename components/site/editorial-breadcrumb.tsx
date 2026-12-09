import Link from "next/link";

export function EditorialBreadcrumb({ title }: { title: string }) {
  return (
    <div className="editorial-breadcrumb">
      <nav className="shell breadcrumbs" aria-label="Breadcrumb">
        <Link href="/">Home</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{title}</span>
      </nav>
    </div>
  );
}
