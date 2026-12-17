"use client";

import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { departments, producers } from "@/lib/commerce/departments";

type Department = (typeof departments)[number];

function DepartmentLinks({
  department,
  close,
}: {
  department: Department;
  close: () => void;
}) {
  const { name, slug, subcategories } = department;
  const [showKambo, setShowKambo] = useState(false);
  useEffect(() => {
    if (!subcategories.some((item) => item.slug === "kambo-stock")) return;
    const controller = new AbortController();
    fetch(
      "/wp-json/wc/store/v1/products?category=kambo-stock&stock_status%5B0%5D=instock&per_page=1&_fields=id",
      { signal: controller.signal },
    )
      .then(async (response) => {
        if (response.ok) setShowKambo((await response.json()).length > 0);
      })
      .catch(() => {});
    return () => controller.abort();
  }, [subcategories]);
  const link = (item: { name: string; slug: string }) => (
    <Link key={item.slug} href={`/collections/${item.slug}`} onClick={close}>
      {item.name}
    </Link>
  );
  return (
    <div className="department-links">
      {link({ name: `All ${name}`, slug })}
      {subcategories
        .filter((item) => item.slug !== "kambo-stock" || showKambo)
        .map(link)}
      {slug === "sacred-incense" &&
        link({ name: "Ceremonial Objects", slug: "ceremonial-objects" })}
      {slug === "rape" && (
        <>
          <details>
            <summary>By Tribe</summary>
            {producers.slice(0, 12).map(link)}
          </details>
          {producers.slice(12).map(link)}
        </>
      )}
    </div>
  );
}

export function DepartmentMenu({
  department,
  mobile,
  active,
  onNavigate,
}: {
  department: Department;
  mobile?: boolean;
  active?: boolean;
  onNavigate: () => void;
}) {
  const [open, setOpen] = useState(false);
  const popup = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  function positionMenu() {
    const rect = trigger.current?.getBoundingClientRect();
    if (!rect || !popup.current) return;
    popup.current.style.setProperty("--menu-left", `${rect.left}px`);
    popup.current.style.setProperty("--menu-top", `${rect.bottom}px`);
  }
  useEffect(() => {
    if (!open || mobile) return;
    positionMenu();
    window.addEventListener("resize", positionMenu);
    window.addEventListener("scroll", positionMenu, true);
    return () => {
      window.removeEventListener("resize", positionMenu);
      window.removeEventListener("scroll", positionMenu, true);
    };
  }, [open, mobile]);
  const id = `department-menu-${department.slug}`;
  const label = (
    <>
      {department.name}
      <ChevronDown size={14} aria-hidden="true" />
    </>
  );
  if (mobile)
    return (
      <details
        className="mobile-department"
        name="mobile-departments"
        onToggle={(e) => setOpen(e.currentTarget.open)}
      >
        <summary>{label}</summary>
        {open && <DepartmentLinks department={department} close={onNavigate} />}
      </details>
    );
  return (
    <>
      <button
        ref={trigger}
        type="button"
        className="department-toggle"
        data-active={active}
        popoverTarget={id}
        aria-expanded={open}
        onClick={() => {
          onNavigate();
          positionMenu();
        }}
      >
        {label}
      </button>
      <div
        ref={popup}
        id={id}
        popover="auto"
        className="department-dropdown"
        onToggle={(e) => setOpen(e.currentTarget.matches(":popover-open"))}
      >
        {open && (
          <DepartmentLinks
            department={department}
            close={() => popup.current?.hidePopover()}
          />
        )}
      </div>
    </>
  );
}
