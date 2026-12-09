import Image from "next/image";
import type { ReactNode } from "react";
import { EditorialBreadcrumb } from "./editorial-breadcrumb";

export function EditorialHeader({ title, children, contentClass = "" }: { title: string; children?: ReactNode; contentClass?: string }) {
  return <>
    <EditorialBreadcrumb title={title} />
    <header className="editorial-band editorial-heading">
      <div className={`shell editorial-heading-inner ${contentClass}`}>
      <Image src="/images/brand/katukina-tree.svg" width={108} height={56} alt="" />
      <h1>{title}</h1>
      {children}
      </div>
    </header>
  </>;
}
