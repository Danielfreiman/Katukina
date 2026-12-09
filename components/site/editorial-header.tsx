import Image from "next/image";
import type { ReactNode } from "react";
import { EditorialBreadcrumb } from "./editorial-breadcrumb";

export function EditorialHeader({ title, children }: { title: string; children?: ReactNode }) {
  return <>
    <EditorialBreadcrumb title={title} />
    <header className="editorial-band editorial-heading">
      <Image src="/images/brand/katukina-tree.svg" width={108} height={56} alt="" />
      <h1>{title}</h1>
      {children}
    </header>
  </>;
}
