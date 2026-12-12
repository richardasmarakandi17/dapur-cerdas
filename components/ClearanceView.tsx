import React, { useState } from "react";
import { Tag, MapPin, Clock, Check } from "lucide-react";
import { ClearanceDeal } from "../types";

interface ClearanceViewProps {
  deals: ClearanceDeal[];
  onToggleBook: (id: string) => void;
}

export const ClearanceView: React.FC<ClearanceViewProps> = ({
  deals,
  onToggleBook,
}) => {
  const [filter, setFilter] = useState<string>("Semua");
  const categories = ["Semua", "Supermarket", "Bakery", "Pasar", "Minimarket"];

  const filtered =
    filter === "Semua" ? deals : deals.filter((d) => d.storeType === filter);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-6">
        <div>
          <h2 className="text-xl font-bold text-slate-900">
            Radar Diskon &amp; Cuci Gudang Bahan Segar
          </h2>
          <p className="mt-1 text-xs text-slate-500">
            Promo anti-food waste hingga 70% dari supermarket, toko roti, dan
            pasar terdekat malam ini.
          </p>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`rounded-xl px-3.5 py-1.5 text-xs font-semibold transition ${
                filter === cat
                  ? "bg-emerald-600 text-white shadow-sm"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {filtered.map((deal) => (
          <div
            key={deal.id}
            className="flex flex-col justify-between rounded-3xl border border-slate-200/80 bg-white p-5 shadow-sm transition hover:shadow-md"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-700">
                  {deal.storeType}
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-rose-100 px-2.5 py-1 text-xs font-extrabold text-rose-700">
                  <Tag className="h-3 w-3" /> -{deal.discountPct}%
                </span>
              </div>

              <h3 className="mt-3.5 text-lg font-bold text-slate-900">
                {deal.itemName}
              </h3>
              <p className="mt-0.5 text-sm font-medium text-slate-600">
                {deal.storeName}
              </p>

              <div className="mt-3.5 flex flex-wrap items-center gap-4 text-xs text-slate-500">
                <span className="inline-flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5 text-emerald-600" />{" "}
                  {deal.distanceKm} km
                </span>
                <span className="inline-flex items-center gap-1 font-medium text-amber-700">
                  <Clock className="h-3.5 w-3.5" /> Berakhir {deal.expiresIn}
                </span>
                <span className="font-semibold text-slate-600">
                  Sisa {deal.stockLeft} paket
                </span>
              </div>
            </div>

            <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
              <div>
                <p className="text-xs text-slate-400 line-through">
                  Rp{deal.originalPrice.toLocaleString("id-ID")}
                </p>
                <p className="text-xl font-extrabold text-emerald-600">
                  Rp{deal.discountPrice.toLocaleString("id-ID")}
                </p>
              </div>
              <button
                onClick={() => onToggleBook(deal.id)}
                disabled={deal.stockLeft === 0 && !deal.booked}
                className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-sm font-semibold transition active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50 ${
                  deal.booked
                    ? "bg-emerald-100 text-emerald-800 hover:bg-emerald-200"
                    : "bg-emerald-600 text-white hover:bg-emerald-700"
                }`}
              >
                {deal.booked && <Check className="h-4 w-4" />}
                {deal.booked
                  ? "Sudah Di-booking"
                  : deal.stockLeft === 0
                    ? "Habis"
                    : "Ambil Promo"}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
