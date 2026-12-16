"use client";
import legacyCategories from "@/lib/commerce/legacy-categories.json";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Menu, ChevronDown, UserRound, X } from "lucide-react";
import { SideCart } from "@/components/commerce/side-cart";
import { departments, selections } from "@/lib/commerce/departments";
import { DestinationSelector } from "@/components/commerce/destination";
import { ProductSearch } from "./product-search";
const categoryNavigation = departments.map(({ name, slug }) => [
  name,
  `/collections/${slug}`,
]);
export function SiteHeader() {
  const pathname = usePathname();
  const isActive = (href: string) =>
    pathname === href ||
    pathname.startsWith(`${href}/`) ||
    (href === "/shop" && pathname.startsWith("/products/"));
  const [panel, setPanel] = useState<"categories" | "menu" | null>(null);
  const [context, setContext] = useState("/shop");
  function toggleFilters() {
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
    setPanel(panel === "categories" ? null : "categories");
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
  return (
    <>
      <a className="skip" href="#content">
        Skip to content
      </a>
      <section className="site-note" aria-label="Shipping and destination">
        <div className="shell site-note-inner">
          <div>
            <Link href="/shipping">Shipping & destinations</Link>
            <DestinationSelector />
          </div>
        </div>
      </section>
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
          <button
            ref={categoryButton}
            className="review-filter-trigger"
            aria-expanded={panel === "categories"}
            aria-controls="all-categories-panel"
            onClick={toggleFilters}
          >
            <Menu size={17} /> Filters
          </button>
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
              onClick={() => setPanel(panel === "menu" ? null : "menu")}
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
            {[...categoryNavigation, ["Journal", "/journal"]].map(
              ([label, href]) => (
                <Link
                  key={href}
                  href={href}
                  aria-current={pathname === href ? "page" : undefined}
                  data-active={isActive(href)}
                  onClick={() => setPanel(null)}
                >
                  {label}
                </Link>
              ),
            )}
          </nav>
        </div>
        {panel === "categories" && (
          <div
            className="header-panel departments-panel"
            id="all-categories-panel"
          >
            <nav className="shell review-filters" aria-label="Filters">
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
            </nav>
          </div>
        )}
        {panel === "menu" && (
          <nav
            className="header-panel mobile-navigation"
            id="mobile-navigation"
            aria-label="Mobile navigation"
          >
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
              {
                title: "Product categories",
                links: categoryNavigation,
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
