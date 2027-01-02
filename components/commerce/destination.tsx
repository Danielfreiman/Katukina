"use client";
import { useEffect, useState, useTransition } from "react";
import { useRouter, usePathname } from "next/navigation";
import { ChevronDown, Globe } from "lucide-react";
import {
  commerceRequest,
  invalidateCommerceReads,
} from "@/lib/commerce/client";
import type { CommerceConfig } from "@/lib/commerce/types";

export function DestinationSelector({
  initialCountry,
}: {
  initialCountry: string;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const [refreshing, startRefresh] = useTransition();
  const [countries, setCountries] = useState<Record<string, string>>({});
  const [country, setCountry] = useState(initialCountry);
  const [currencies, setCurrencies] = useState<string[]>([]);
  const [currency, setCurrency] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  useEffect(() => {
    if (pathname === "/checkout") {
      const syncCheckout = (event: Event) => {
        const data = (
          event as CustomEvent<
            Pick<CommerceConfig, "countries" | "destination">
          >
        ).detail;
        setCountries(data.countries);
        setCountry(data.destination);
      };
      window.addEventListener("katukina-checkout-country", syncCheckout);
      return () =>
        window.removeEventListener("katukina-checkout-country", syncCheckout);
    }
    let active = true;
    let destinationChanged = false;
    function refreshCountries() {
      if (document.hidden) return;
      commerceRequest<CommerceConfig>("config")
        .then((config) => {
          if (active) setCountries(config.countries || {});
        })
        .catch(() => {});
    }
    function syncDestination(event: Event) {
      destinationChanged = true;
      setCountry((event as CustomEvent<string>).detail);
    }
    function onSelectorFocus(event: FocusEvent) {
      if (
        event.target instanceof HTMLSelectElement &&
        event.target.closest(".destination-selector")
      ) {
        refreshCountries();
      }
    }
    window.addEventListener("katukina-destination-updated", syncDestination);
    window.addEventListener("focus", refreshCountries);
    document.addEventListener("visibilitychange", refreshCountries);
    document.addEventListener("focusin", onSelectorFocus);
    commerceRequest<CommerceConfig>("config")
      .then((config) => {
        if (!active) return;
        setCountries(config.countries || {});
        if (!destinationChanged) {
          setCountry(config.destination || "");
          if (config.destination !== initialCountry)
            startRefresh(() => router.refresh());
        }
        setCurrencies(config.currencies || []);
        setCurrency(config.currency || "");
      })
      .catch(() => {});
    return () => {
      active = false;
      window.removeEventListener("focus", refreshCountries);
      document.removeEventListener("visibilitychange", refreshCountries);
      document.removeEventListener("focusin", onSelectorFocus);
      window.removeEventListener(
        "katukina-destination-updated",
        syncDestination,
      );
    };
  }, [pathname, router, initialCountry]);
  async function select(value: string) {
    invalidateCommerceReads();
    setBusy(true);
    setMessage("");
    try {
      const response = await fetch("/api/commerce/address", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          shipping_address: {
            country: value,
            state: "",
            postcode: "",
            city: "",
          },
          billing_address: {
            country: value,
            state: "",
            postcode: "",
            city: "",
          },
        }),
      });
      const data = await response.json();
      if (!response.ok)
        throw new Error(data.message || "Destination could not be updated.");
      window.dispatchEvent(
        new CustomEvent("katukina-destination-updated", { detail: value }),
      );
      const picker =
        document.querySelector<HTMLDetailsElement>("#delivery-country");
      if (picker) {
        picker.open = false;
        picker.querySelector("summary")?.focus({ preventScroll: true });
      }
      startRefresh(() => router.refresh());
      window.dispatchEvent(new Event("katukina-cart-updated"));
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Please try again.");
    } finally {
      invalidateCommerceReads();
      setBusy(false);
    }
  }
  if (!Object.keys(countries).length) return null;
  if (pathname === "/checkout")
    return (
      <button
        type="button"
        className="checkout-country-link"
        onClick={() =>
          document.getElementById("checkout-shipping-country")?.focus()
        }
      >
        Ship to {countries[country] || "Choose country"} &#9662;
      </button>
    );
  async function selectCurrency(value: string) {
    invalidateCommerceReads();
    setBusy(true);
    setMessage("");
    try {
      const response = await fetch("/api/commerce/currency", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ currency: value }),
      });
      const data = await response.json();
      if (!response.ok)
        throw new Error(data.message || "Currency could not be changed.");
      setCurrency(value);
      startRefresh(() => router.refresh());
      window.dispatchEvent(new Event("katukina-cart-updated"));
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Please try again.");
    } finally {
      invalidateCommerceReads();
      setBusy(false);
    }
  }
  return (
    <div className="destination-selector">
      <details
        id="delivery-country"
        className="country-picker"
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget))
            event.currentTarget.open = false;
        }}
        onKeyDown={(event) => {
          if (event.key === "Escape") {
            event.currentTarget.open = false;
            event.currentTarget.querySelector("summary")?.focus();
          }
        }}
      >
        <summary>
          <Globe size={15} strokeWidth={1.7} aria-hidden />
          <span>{countries[country] ? `Ship to ${countries[country]}` : "Choose country"}</span>
          <ChevronDown size={13} aria-hidden />
        </summary>
        <div className="country-options">
          <strong>Where are we shipping to?</strong>
          <p>
            Select your delivery country to see which products are available to
            you.
          </p>
          <label>
            <select
              aria-label="Shopping destination"
              value={country}
              disabled={busy || refreshing}
              onChange={(event) => select(event.target.value)}
            >
              <option value="">Choose country</option>
              {Object.entries(countries).map(([code, name]) => (
                <option key={code} value={code}>
                  {name}
                </option>
              ))}
            </select>
          </label>
        </div>
      </details>
      {currencies.length > 1 && (
        <label>
          {" "}
          Currency{" "}
          <select
            aria-label="Shopping currency"
            value={currency}
            disabled={busy || refreshing}
            onChange={(event) => selectCurrency(event.target.value)}
          >
            {currencies.map((code) => (
              <option key={code}>{code}</option>
            ))}
          </select>
        </label>
      )}
      {message && <span role="alert"> {message}</span>}
    </div>
  );
}
