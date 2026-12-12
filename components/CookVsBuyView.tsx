import React, { useState } from "react";
import { Calculator, Clock, Flame, Store, Bike } from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";
import { DISH_COMPARISONS } from "../constants";

export const CookVsBuyView: React.FC = () => {
  const [selectedDishId, setSelectedDishId] = useState<string>(
    DISH_COMPARISONS[0].id,
  );
  const [portions, setPortions] = useState<number>(2);
  const [hasBasicSpices, setHasBasicSpices] = useState<boolean>(true);

  const dish =
    DISH_COMPARISONS.find((d) => d.id === selectedDishId) ||
    DISH_COMPARISONS[0];

  const cookTotal =
    dish.baseIngredientCostPerPortion * portions +
    (hasBasicSpices ? 1500 : dish.fixedSpiceAndGasCost);
  const wartegTotal = dish.wartegPricePerPortion * portions;
  const ojolTotal = dish.ojolPricePerPortion * portions + 8000;

  const isCookingCheaper = cookTotal < wartegTotal;
  const savingsVsWarteg = Math.abs(wartegTotal - cookTotal);

  const chartData = [
    { name: "Masak Sendiri", biaya: cookTotal, color: "#059669" },
    { name: "Beli Warteg", biaya: wartegTotal, color: "#f59e0b" },
    { name: "Pesan Ojol", biaya: ojolTotal, color: "#ef4444" },
  ];

  return (
    <div className="space-y-6">
      <div className="rounded-3xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-6">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-amber-100 text-amber-700">
            <Calculator className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-900">
              Kalkulator Masak vs Beli Jadi
            </h2>
            <p className="text-xs text-slate-500">
              Bandingkan biaya bahan + gas + minyak dengan harga warteg &amp;
              ojol sesuai jumlah porsi.
            </p>
          </div>
        </div>

        <div className="mt-6 grid gap-5 sm:grid-cols-12">
          <div className="sm:col-span-5">
            <label
              htmlFor="dish-select"
              className="block text-xs font-bold uppercase tracking-wider text-slate-500"
            >
              Pilih Menu Masakan
            </label>
            <select
              id="dish-select"
              value={selectedDishId}
              onChange={(e) => setSelectedDishId(e.target.value)}
              className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-semibold text-slate-900 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
            >
              {DISH_COMPARISONS.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.name}
                </option>
              ))}
            </select>
          </div>

          <div className="sm:col-span-4">
            <div className="flex items-center justify-between">
              <label
                htmlFor="portions-range"
                className="text-xs font-bold uppercase tracking-wider text-slate-500"
              >
                Jumlah Porsi
              </label>
              <span className="rounded-lg bg-emerald-50 px-2 py-0.5 text-xs font-bold text-emerald-700">
                {portions} Orang
              </span>
            </div>
            <input
              id="portions-range"
              type="range"
              min={1}
              max={6}
              value={portions}
              onChange={(e) => setPortions(Number(e.target.value))}
              className="mt-3.5 w-full accent-emerald-600"
            />
          </div>

          <div className="flex items-center sm:col-span-3 sm:pt-5">
            <label className="flex cursor-pointer items-center gap-2.5 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-100">
              <input
                type="checkbox"
                checked={hasBasicSpices}
                onChange={(e) => setHasBasicSpices(e.target.checked)}
                className="h-4 w-4 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500"
              />
              Punya bumbu dasar
            </label>
          </div>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-3xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-6">
          <h3 className="text-base font-bold text-slate-800">
            Grafik Perbandingan Biaya ({portions} Porsi)
          </h3>
          <div className="mt-4 h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={chartData}
                margin={{ top: 10, right: 16, left: 8, bottom: 0 }}
              >
                <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                <YAxis
                  tickFormatter={(v) => `Rp${v / 1000}k`}
                  tick={{ fontSize: 12 }}
                />
                <Tooltip
                  formatter={(value) =>
                    `Rp${Number(value ?? 0).toLocaleString("id-ID")}`
                  }
                />
                <Bar dataKey="biaya" radius={[10, 10, 0, 0]}>
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-5 rounded-3xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-6">
          <div>
            <div
              className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-bold ${
                isCookingCheaper
                  ? "bg-emerald-100 text-emerald-800"
                  : "bg-amber-100 text-amber-800"
              }`}
            >
              {isCookingCheaper
                ? "REKOMENDASI: MASAK SENDIRI"
                : "REKOMENDASI: BELI JADI"}
            </div>
            <h3 className="mt-3 text-xl font-extrabold text-slate-900">
              {isCookingCheaper
                ? `Hemat Rp${savingsVsWarteg.toLocaleString("id-ID")} dibanding Warteg`
                : `Beli jadi lebih hemat Rp${savingsVsWarteg.toLocaleString("id-ID")} & hemat waktu`}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Rincian bahan: {dish.ingredientsSummary}
            </p>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div
              className={`rounded-2xl p-3.5 ${
                isCookingCheaper
                  ? "bg-emerald-50 ring-2 ring-emerald-500/30"
                  : "bg-slate-50"
              }`}
            >
              <div className="flex items-center gap-1 text-xs font-bold text-emerald-700">
                <Flame className="h-3.5 w-3.5" /> Masak
              </div>
              <p className="mt-1.5 text-base font-extrabold text-slate-900">
                Rp{cookTotal.toLocaleString("id-ID")}
              </p>
              <p className="mt-0.5 flex items-center gap-1 text-[11px] text-slate-500">
                <Clock className="h-3 w-3" /> {dish.prepMinutes} mnt
              </p>
            </div>

            <div
              className={`rounded-2xl p-3.5 ${
                !isCookingCheaper
                  ? "bg-amber-50 ring-2 ring-amber-500/30"
                  : "bg-slate-50"
              }`}
            >
              <div className="flex items-center gap-1 text-xs font-bold text-amber-700">
                <Store className="h-3.5 w-3.5" /> Warteg
              </div>
              <p className="mt-1.5 text-base font-extrabold text-slate-900">
                Rp{wartegTotal.toLocaleString("id-ID")}
              </p>
              <p className="mt-0.5 text-[11px] text-slate-500">
                Langsung makan
              </p>
            </div>

            <div className="rounded-2xl bg-rose-50/70 p-3.5">
              <div className="flex items-center gap-1 text-xs font-bold text-rose-700">
                <Bike className="h-3.5 w-3.5" /> Ojol
              </div>
              <p className="mt-1.5 text-base font-extrabold text-slate-900">
                Rp{ojolTotal.toLocaleString("id-ID")}
              </p>
              <p className="mt-0.5 text-[11px] text-slate-500">
                Termasuk ongkir
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
