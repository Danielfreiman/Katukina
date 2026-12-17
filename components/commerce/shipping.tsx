"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Truck } from "lucide-react";
import { Cart, CommerceConfig, formatMoney } from "@/lib/commerce/types";
import { commerceRequest } from "./cart";
export function ShippingCalculator({ config }: { config: CommerceConfig }) {
  const [country, setCountry] = useState(config.destination || "");
  const [postcode, setPostcode] = useState("");
  const [cart, setCart] = useState<Cart>();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const revision = useRef(0);
  useEffect(() => {
    let active = true;
    const initialRevision = revision.current;
    if (!config.destination) {
      commerceRequest<CommerceConfig>("config").then((settings) => {
        if (active && initialRevision === revision.current && settings.destination) {
          setCountry(settings.destination);
        }
      }).catch(() => {});
    }
    function syncDestination(event: Event) {
      revision.current++;
      setCountry((event as CustomEvent<string>).detail);
      setPostcode("");
      setCart(undefined);
      setError("");
    }
    window.addEventListener("katukina-destination-updated", syncDestination);
    return () => {
      active = false;
      window.removeEventListener(
        "katukina-destination-updated",
        syncDestination,
      );
    };
  }, [config.destination]);
  async function estimate(event: React.FormEvent) {
    event.preventDefault();
    setBusy(true);
    setError("");
    const currentRevision = revision.current;
    try {
      const current = await commerceRequest<Cart>("cart");
      if (currentRevision !== revision.current) return;
      if (!current.items.length)
        throw new Error(
          "Add an item to your bag to calculate delivery for its weight and destination.",
        );
      const updated = await commerceRequest<Cart>("address", {
        shipping_address: { country, postcode },
        billing_address: { country, postcode },
      });
      if (currentRevision !== revision.current) return;
      window.dispatchEvent(
        new CustomEvent("katukina-destination-updated", { detail: country }),
      );
      setPostcode(postcode);
      setCart(updated);
      window.dispatchEvent(new Event("katukina-cart-updated"));
    } catch (e) {
      setError(e instanceof Error ? e.message : "Please try again.");
    } finally {
      setBusy(false);
    }
  }
  return (
    <div className="shipping-estimator">
      <form className="commerce-form" onSubmit={estimate}>
        <h2>Estimate delivery for your bag</h2>
        <label>
          Country
          <select
            autoComplete="shipping country"
            disabled={busy}
            value={country}
            onChange={(e) => {
              setCountry(e.target.value);
              setPostcode("");
              setCart(undefined);
              setError("");
            }}
            required
          >
            <option value="">Choose country</option>
            {Object.entries(config.countries).map(([code, name]) => (
              <option key={code} value={code}>
                {name}
              </option>
            ))}
          </select>
        </label>
        <label>
          Postcode
          <input
            autoComplete="shipping postal-code"
            disabled={busy}
            value={postcode}
            onChange={(e) => {
              setPostcode(e.target.value);
              setCart(undefined);
              setError("");
            }}
            required
          />
        </label>
        <button className="button primary" disabled={busy || !country}>
          {busy ? "Calculating…" : "Calculate delivery"}
        </button>
        {error && (
          <p role="alert" className="commerce-error">
            {error}
          </p>
        )}
        <Link href="/shop" className="text-link">
          Explore the collection
        </Link>
      </form>
      <section className="shipping-results" aria-labelledby="shipping-results-title">
        <Truck size={32} strokeWidth={1.5} aria-hidden="true" />
        <h2 id="shipping-results-title">Delivery options</h2>
        <div aria-live="polite" aria-busy={busy}>
        {cart && !cart.shipping_rates.length ? <p>No service is available for this address.</p> : cart ? (
          cart.shipping_rates.map((pack) =>
            pack.shipping_rates.length ? (
              pack.shipping_rates.map((rate) => (
                <p key={rate.rate_id}>
                  {rate.name} ·{" "}
                  {formatMoney(
                    rate.price,
                    rate.currency_code,
                    rate.currency_minor_unit,
                  )}
                </p>
              ))
            ) : (
              <p key={pack.package_id}>
                No service is available for this address.
              </p>
            ),
          )
        ) : (
          <p>
            Enter your destination to see delivery services and prices for the items in your bag.
          </p>
        )}
        </div>
        <Link href="/cart" className="text-link">
          Review your bag
        </Link>
        {(config.notices[country]?.note || config.local_checkout) && (
          <div className="shipping-notes">
            {config.notices[country]?.note && <p>{config.notices[country].note}</p>}
            {config.local_checkout && <p>Local preview. The test delivery service does not dispatch goods.</p>}
          </div>
        )}
      </section>
    </div>
  );
}
