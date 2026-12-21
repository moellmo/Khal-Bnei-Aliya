"use client";

import { useMemo, useState } from "react";
import { submitKiddushReservation } from "./actions";
import PublicFormProtection from "@/app/components/PublicFormProtection";

type KiddushItem = {
  id: string;
  name: string;
  description: string | null;
  price: number;
  default_quantity: number;
};

type ShabbosOption = {
  date: string;
  label: string;
  reserved: boolean;
};

type KiddushReservationFormProps = {
  items: KiddushItem[];
  shabbosOptions: ShabbosOption[];
  zelleEmail: string;
  baseFeeAmount: number;
  minimumTotalAmount: number;
};

function formatMoney(amount: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(amount);
}

export default function KiddushReservationForm({
  items,
  shabbosOptions,
  zelleEmail,
  baseFeeAmount,
  minimumTotalAmount,
}: KiddushReservationFormProps) {
  const [quantities, setQuantities] = useState<Record<string, number>>(() =>
    Object.fromEntries(
      items.map((item) => [item.id, Number(item.default_quantity || 0)])
    )
  );

  const itemSubtotal = useMemo(
    () =>
      items.reduce(
        (sum, item) =>
          sum + Number(quantities[item.id] || 0) * Number(item.price || 0),
        0
      ),
    [items, quantities]
  );
  const subtotalWithBase = itemSubtotal + baseFeeAmount;
  const minimumAdjustment = Math.max(0, minimumTotalAmount - subtotalWithBase);
  const total = subtotalWithBase + minimumAdjustment;

  function setQuantity(item: KiddushItem, value: string) {
    const parsed = Math.max(0, Math.floor(Number(value || 0)));

    setQuantities((current) => ({
      ...current,
      [item.id]: Number.isFinite(parsed) ? parsed : 0,
    }));
  }

  return (
    <form action={submitKiddushReservation} className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2 text-sm font-bold text-slate-700">
          <label htmlFor="sponsor-name">Sponsor Name for the Weekly Zmanim</label>
          <input
            id="sponsor-name"
            name="sponsor_name"
            aria-describedby="sponsor-name-help"
            required
            className="w-full rounded-xl border border-[#d8cdb7] bg-white px-4 py-3 text-slate-900"
            placeholder="The Cohen Family"
          />
          <span id="sponsor-name-help" className="block font-normal leading-5 text-slate-600">
            Enter the name exactly as you want it to appear in the sponsorship
            line of the weekly Zmanim.
          </span>
        </div>

        <label className="space-y-2 text-sm font-bold text-slate-700">
          Email
          <input
            name="sponsor_email"
            type="email"
            required
            className="w-full rounded-xl border border-[#d8cdb7] bg-white px-4 py-3 text-slate-900"
            placeholder="name@example.com"
          />
        </label>

        <label className="space-y-2 text-sm font-bold text-slate-700">
          Phone
          <input
            name="sponsor_phone"
            type="tel"
            className="w-full rounded-xl border border-[#d8cdb7] bg-white px-4 py-3 text-slate-900"
            placeholder="718-555-1234"
          />
        </label>

        <label className="space-y-2 text-sm font-bold text-slate-700">
          Shabbos / Parsha
          <select
            name="shabbos_date"
            required
            className="w-full rounded-xl border border-[#d8cdb7] bg-white px-4 py-3 text-slate-900"
          >
            <option value="">Choose a Shabbos</option>
            {shabbosOptions.map((option) => (
              <option
                key={option.date}
                value={option.date}
                disabled={option.reserved}
              >
                {option.label}
                {option.reserved ? " - reserved" : ""}
              </option>
            ))}
          </select>
        </label>
      </div>

      <label className="block space-y-2 text-sm font-bold text-slate-700">
        Sponsorship Text
        <textarea
          name="sponsorship_text"
          rows={3}
          required
          className="w-full rounded-xl border border-[#d8cdb7] bg-white px-4 py-3 text-slate-900"
          placeholder="In honor of... / L'ilui nishmas..."
        />
      </label>

      <div className="rounded-2xl border border-[#e3d9c7] bg-[#fbf8f2] p-4 sm:p-5">
        <div className="border-b border-[#e3d9c7] pb-4">
          <div>
            <h2 className="text-xl font-black text-slate-900">
              Additional Items
            </h2>
            <p className="mt-1 text-sm leading-6 text-slate-600">
              Enter the quantities you’d like to add beyond what’s included
              in your sponsorship. Leave quantities at zero for no extras.
              We review special requests separately.
            </p>
          </div>
        </div>

        <div className="mt-4 grid gap-3">
          {items.map((item) => (
            <div
              key={item.id}
              className="grid gap-3 rounded-2xl border border-[#e9dfcf] bg-white p-4 md:grid-cols-[minmax(0,1fr)_120px]"
            >
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <p className="font-black text-slate-900">{item.name}</p>
                  <span className="rounded-full bg-[#f0e5ca] px-2.5 py-1 text-xs font-black text-[#8b6b2e]">
                    {formatMoney(Number(item.price || 0))} ea
                  </span>
                </div>
                <p className="mt-1 text-sm font-semibold text-slate-500">
                  {item.description || "Standard Kiddush item"}
                  {item.default_quantity > 0
                    ? ` | Suggested ${item.default_quantity}`
                    : ""}
                </p>
              </div>

              <label className="grid gap-1 text-sm font-bold text-slate-700">
                Quantity
                <input
                  name={`item_${item.id}`}
                  type="number"
                  min="0"
                  step="1"
                  value={quantities[item.id] || 0}
                  onChange={(event) =>
                    setQuantity(item, event.currentTarget.value)
                  }
                  className="h-12 w-full rounded-xl border border-[#d8cdb7] bg-white px-3 py-2.5 text-right text-base font-black text-slate-900"
                />
              </label>
            </div>
          ))}
        </div>

        <label className="mt-4 block space-y-2 text-sm font-bold text-slate-700">
          Special Requests
          <textarea
            name="special_requests"
            rows={3}
            className="w-full rounded-xl border border-[#d8cdb7] bg-white px-4 py-3 text-slate-900"
            placeholder="Sushi, catered cholent, salami, setup notes..."
          />
          <span className="block text-xs font-semibold text-slate-500">
            Special requests are not included in this checkout and will be
            charged separately after review.
          </span>
        </label>

        <div className="mt-4 flex items-center justify-between gap-4 rounded-2xl bg-[#1d2940] p-5 text-white">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.18em] text-[#d9bf7a]">
              Estimated Total
            </p>
            <p className="mt-1 text-xs font-bold text-slate-200">
              Special requests charged separately
            </p>
            {minimumAdjustment > 0 ? (
              <p className="mt-1 text-xs font-semibold text-slate-300">
                Minimum total: {formatMoney(minimumTotalAmount)}
              </p>
            ) : null}
          </div>
          <p className="text-3xl font-black text-[#ffd447]">
            {formatMoney(total)}
          </p>
        </div>
      </div>

      <div className="rounded-2xl border border-[#e3d9c7] bg-white p-4 sm:p-5">
        <h2 className="text-xl font-black text-slate-900">Payment</h2>
        <p className="mt-1 text-sm leading-6 text-slate-600">
          Card payment continues to secure checkout. Zelle submissions go to
          accounting review.
        </p>

        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <label className="flex cursor-pointer items-start gap-3 rounded-2xl border border-[#d8cdb7] bg-[#fbf8f2] p-4">
            <input
              name="payment_method"
              type="radio"
              value="card"
              required
              className="mt-1"
            />
            <span>
              <span className="block font-black text-slate-900">
                Pay by Card
              </span>
              <span className="mt-1 block text-sm text-slate-600">
                Continue to secure card checkout and receive a receipt.
              </span>
            </span>
          </label>

          <label className="flex cursor-pointer items-start gap-3 rounded-2xl border border-[#d8cdb7] bg-[#fbf8f2] p-4">
            <input
              name="payment_method"
              type="radio"
              value="zelle"
              required
              className="mt-1"
            />
            <span>
              <span className="block font-black text-slate-900">
                I Paid by Zelle
              </span>
              <span className="mt-1 block text-sm text-slate-600">
                Send to {zelleEmail}, then submit for review.
              </span>
            </span>
          </label>
        </div>
      </div>

      <PublicFormProtection id="kiddush-reservation" />
      <button
        type="submit"
        className="w-full rounded-full bg-[#8b6b2e] px-6 py-4 text-base font-black text-white transition hover:bg-[#745822]"
      >
        Submit Kiddush Reservation
      </button>
    </form>
  );
}
