"use client";

import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { departments, producers } from "@/lib/commerce/departments";

type Department = (typeof departments)[number];

const exploreFields = ["Ingredient", "Strength", "Intention", "Origin"];

function RapeLinks({ mobile, close }: { mobile?: boolean; close: () => void }) {
  const collection = ({ name, slug }: { name: string; slug: string }) => (
    <Link key={slug} href={`/collections/${slug}`} onClick={close}>{name}</Link>
  );
  const groups = [
    { title: "By Tribe", links: producers.slice(0, 12).map(collection) },
    { title: "Other Blends", links: producers.slice(12).map(item =>
      collection({ ...item, name: item.name === "Caboclo" ? "Caboclo Blends" : item.name })) },
    { title: "Accessories & Sets", links: departments.find(d => d.slug === "rape")!.subcategories
      .slice().sort((a, b) => Number(a.slug.includes("kits")) - Number(b.slug.includes("kits"))).map(collection) },
    { title: "Explore Rapé", links: exploreFields.map(field => (
      <Link key={field} href={`/collections/rape#rape-filter-${field.toLowerCase()}`} onClick={close}>By {field}</Link>
    )) },
  ];
  return <div className="department-links rape-menu-groups">{groups.map(group => mobile
    ? <details key={group.title}><summary>{group.title}</summary>{group.links}</details>
    : <section key={group.title}><h3>{group.title}</h3>{group.links}</section>
  )}</div>;
}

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
  const isRape = department.slug === "rape";
  const collectionLink = <Link href="/collections/rape" onClick={onNavigate} aria-current={active ? "page" : undefined}>Rapé</Link>;
  const label = (
    <>
      {!isRape && department.name}
      <ChevronDown size={14} aria-hidden="true" />
    </>
  );
  if (mobile && isRape)
    return <div className="mobile-rape-menu">
      <div className="rape-menu-trigger">{collectionLink}
        <button type="button" aria-label="Rapé menu" aria-expanded={open} aria-controls="mobile-rape-links" onClick={() => setOpen(!open)}>{label}</button>
      </div>
      <div id="mobile-rape-links" hidden={!open}><RapeLinks mobile close={onNavigate} /></div>
    </div>;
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
      {isRape && collectionLink}
      <button
        ref={trigger}
        type="button"
        className="department-toggle"
        data-active={active}
        popoverTarget={id}
        aria-label={isRape ? "Rapé menu" : undefined}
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
        {open && (isRape ? <RapeLinks close={() => popup.current?.hidePopover()} /> :
          <DepartmentLinks
            department={department}
            close={() => popup.current?.hidePopover()}
          />
        )}
      </div>
    </>
  );
}
