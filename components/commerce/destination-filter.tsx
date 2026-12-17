"use client";
import { useRouter } from "next/navigation";
import { useOptimistic, useTransition } from "react";

export function openCountryPicker() {
  const picker =
    document.querySelector<HTMLDetailsElement>("#delivery-country");
  if (!picker) return;
  picker.open = true;
  picker.querySelector("select")?.focus();
}

function setCatalogFilter(enabled: boolean) {
  document.cookie = `katukina_catalog=${enabled ? "available" : "all"}; Path=/; Max-Age=1209600; SameSite=Lax`;
}

export function AvailableProductsLink() {
  return (
    <a href="/shop" onClick={() => setCatalogFilter(true)}>
      Explore available products
    </a>
  );
}

export function DestinationFilter({
  selected,
  enabled,
}: {
  selected: boolean;
  enabled: boolean;
}) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [checked, setChecked] = useOptimistic(selected && enabled);
  return (
    <label className="destination-filter">
      <input
        type="checkbox"
        checked={checked}
        disabled={pending}
        onChange={(event) => {
          if (!selected) return openCountryPicker();
          const next = event.target.checked;
          setCatalogFilter(next);
          startTransition(() => {
            setChecked(next);
            router.refresh();
          });
        }}
      />
      Show only products available in my country
    </label>
  );
}
