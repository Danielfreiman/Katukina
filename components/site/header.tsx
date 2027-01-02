"use client";
import legacyCategories from "@/lib/commerce/legacy-categories.json";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Menu, ChevronDown, Pause, Play, Truck, UserRound, X } from "lucide-react";
import { SideCart } from "@/components/commerce/side-cart";
import { departments, selections } from "@/lib/commerce/departments";
import { DestinationSelector } from "@/components/commerce/destination";
import { ProductSearch } from "./product-search";
import { DepartmentMenu } from "./department-menu";
const heritageMessages = (
  <>
    <span><strong>Rapé specialists since 2015.</strong> We brought blends from Indigenous makers in Acre, Brazil, online when they were still hard to find.</span>
    <span>Our name honors the <strong>Katukina people</strong> of the Brazilian Amazon.</span>
  </>
);
export function SiteHeader({ destination }: { destination: string }) {
  const pathname = usePathname();
  const isActive = (href: string) =>
    pathname === href ||
    pathname.startsWith(`${href}/`) ||
    (href === "/shop" && pathname.startsWith("/products/"));
  const [panel, setPanel] = useState<"categories" | "menu" | null>(null);
  const [context, setContext] = useState("/shop");
  const [paused, setPaused] = useState(false);
  function togglePanel(next: "categories" | "menu") {
    const loc = new URL(window.location.href);
    const oldCategory = loc.pathname.match(/^\/products\/([^/]+)\/?$/)?.[1];
    const catalog =
      loc.pathname === "/shop" || loc.pathname.startsWith("/collections/");
    const base = catalog
      ? loc.pathname
      : oldCategory && legacyCategories.includes(oldCategory)
        ? `/collections/${oldCategory}`
        : "/shop";
    const params =
      catalog || base !== "/shop" ? loc.searchParams : new URLSearchParams();
    params.delete("page");
    params.delete("selection");
    setContext(base + (params.size ? "?" + params : ""));
    setPanel(panel === next ? null : next);
  }
  const categoryButton = useRef<HTMLButtonElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!panel) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setPanel(null);
        (panel === "categories" ? categoryButton : menuButton).current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [panel]);
  const shoppingLinks = (
    <>
      {Object.entries(selections).map(([key, label]) => (
        <Link
          key={key}
          href={
            context +
            (context.includes("?") ? "&" : "?") +
            "selection=" +
            key
          }
          onClick={() => setPanel(null)}
        >
          {label}
        </Link>
      ))}
      <Link
        href={context + "#more-filters"}
        onClick={() => {
          setPanel(null);
          if (location.hash === "#more-filters")
            window.dispatchEvent(new Event("katukina-more-filters"));
        }}
      >
        More Filters
      </Link>
    </>
  );
  return (
    <>
      <a className="skip" href="#content">
        Skip to content
      </a>
      <div className="site-note">
        <div className="site-note-content shell">
          <div className="heritage-strip">
            <button
              type="button"
              className="heritage-toggle"
              aria-label={paused ? "Resume announcements" : "Pause announcements"}
              onClick={() => setPaused(!paused)}
            >
              {paused ? <Play size={14} aria-hidden /> : <Pause size={14} aria-hidden />}
            </button>
            <Link href="/about">
              <span className="heritage-track" data-paused={paused}>
                <span>{heritageMessages}</span>
                <span aria-hidden="true">{heritageMessages}</span>
              </span>
            </Link>
          </div>
          <section className="shipping-tools" aria-label="Shipping and destination">
            <Link href="/shipping">
              <Truck size={16} strokeWidth={1.7} aria-hidden />
              Shipping &amp; destinations
            </Link>
            <DestinationSelector initialCountry={destination} />
          </section>
        </div>
      </div>
      <header className="header-wrap">
        <div className="site-header shell">
          <a
            href="/#top"
            className="wordmark"
            aria-label="Katukina.com — home"
            onClick={() => setPanel(null)}
          >
            <Image
              src="/images/brand/katukina-logo-horizontal.svg"
              alt="Katukina.com"
              width={969}
              height={239}
              className="header-logo"
              loading="eager"
              unoptimized
            />
          </a>
          <div className="header-search-slot" onFocus={() => setPanel(null)}>
            <ProductSearch inline onNavigate={() => setPanel(null)} />
          </div>
          <div className="header-actions">
            <Link
              className="icon-button account-link"
              href="/account"
              aria-label="My account"
            >
              <UserRound size={22} strokeWidth={1.5} />
              <span className="header-action-label">Account</span>
            </Link>
            <SideCart onOpen={() => setPanel(null)} />
            <button
              ref={menuButton}
              className="icon-button menu-toggle"
              aria-label={panel === "menu" ? "Close menu" : "Open menu"}
              aria-expanded={panel === "menu"}
              aria-controls="mobile-navigation"
              onClick={() => togglePanel("menu")}
            >
              {panel === "menu" ? <X size={23} /> : <Menu size={23} />}
            </button>
          </div>
        </div>
        <div className="header-categories">
          <nav
            className="shell category-navigation"
            aria-label="Main navigation"
          >
            <button
              ref={categoryButton}
              type="button"
              className="departments-trigger"
              aria-expanded={panel === "categories"}
              aria-controls="all-categories-panel"
              onClick={() => togglePanel("categories")}
            >
              Browse products <ChevronDown size={16} aria-hidden="true" />
            </button>
            {departments.map(department => (
              <DepartmentMenu
                key={department.slug}
                department={department}
                active={isActive(`/collections/${department.slug}`)}
                onNavigate={() => setPanel(null)}
              />
            ))}
            <Link href="/journal" data-active={isActive("/journal")} aria-current={pathname === "/journal" ? "page" : undefined} onClick={() => setPanel(null)}>Journal</Link>
          </nav>
        </div>
        {panel === "categories" && (
          <div
            className="header-panel departments-panel"
            id="all-categories-panel"
          >
            <nav className="shell review-filters" aria-label="Browse products">
              {shoppingLinks}
            </nav>
          </div>
        )}
        {panel === "menu" && (
          <nav
            className="header-panel mobile-navigation"
            id="mobile-navigation"
            aria-label="Mobile navigation"
          >
            <section className="mobile-navigation-group" aria-label="Browse products">
              <h2>Browse products</h2>
              {shoppingLinks}
            </section>
            {[
              {
                title: "Account & information",
                appearance: "information",
                links: [
                  ["My account", "/account"],
                  ["Shipping & destinations", "/shipping"],
                  ["Journal", "/journal"],
                ],
              },
            ].map(({ title, appearance, links }) => (
              <section
                className="mobile-navigation-group"
                data-appearance={appearance}
                key={title}
                aria-label={title}
              >
                <h2>{title}</h2>
                {links.map(([label, href]) => (
                  <Link
                    key={href}
                    href={href}
                    aria-current={pathname === href ? "page" : undefined}
                    data-active={isActive(href)}
                    onClick={() => setPanel(null)}
                  >
                    {label}
                  </Link>
                ))}
              </section>
            ))}
            <section className="mobile-navigation-group" aria-label="Product categories">
              <h2>Product categories</h2>
              {departments.map(department => (
                <DepartmentMenu key={department.slug} department={department} mobile onNavigate={() => setPanel(null)} />
              ))}
            </section>
          </nav>
        )}
      </header>
      {panel && (
        <button
          className="header-backdrop"
          aria-label="Close navigation panel"
          onClick={() => setPanel(null)}
        />
      )}
    </>
  );
}
