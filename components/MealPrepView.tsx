import React, { useState } from "react";
import {
  Sparkles,
  ShoppingBag,
  ChefHat,
  AlertCircle,
  CheckCircle2,
  Loader2,
} from "lucide-react";
import { MealPlanResponse, PantryItem } from "../types";
import { generateDailyMealPlan } from "../services/geminiService";

interface MealPrepViewProps {
  pantryItems: PantryItem[];
}

export const MealPrepView: React.FC<MealPrepViewProps> = ({ pantryItems }) => {
  const [budget, setBudget] = useState<number>(30000);
  const [portions, setPortions] = useState<number>(3);
  const [preference, setPreference] = useState<string>(
    "Masakan rumahan praktis, tanpa santan",
  );
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [plan, setPlan] = useState<MealPlanResponse | null>(null);

  const expiringSoon = pantryItems.filter((item) => item.expiryDaysLeft <= 3);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const safeBudget = Math.max(5000, budget || 5000);
      const safePortions = Math.max(1, portions || 1);
      const result = await generateDailyMealPlan(
        safeBudget,
        safePortions,
        preference,
        pantryItems,
      );
      setPlan(result);
    } catch (err) {
      console.error(err);
      setError(
        "Gagal menghubungi AI Dapur. Pastikan koneksi internet stabil lalu coba lagi.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="rounded-3xl bg-gradient-to-br from-emerald-600 via-emerald-600 to-teal-700 p-6 text-white shadow-md sm:p-7">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold backdrop-blur-sm">
              <Sparkles className="h-3.5 w-3.5" />
              AI Isi Kulkas &amp; Meal Prep Budget
            </span>
            <h2 className="mt-3 text-2xl font-extrabold tracking-tight sm:text-3xl">
              Masak Apa Hari Ini?
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-emerald-50">
              AI otomatis menyusun menu Pagi–Siang–Malam sesuai isi kulkasmu
              lengkap dengan takaran belanja warung agar tidak mubazir.
            </p>
          </div>
          <div className="shrink-0 rounded-2xl bg-white/10 px-4 py-3 backdrop-blur-sm">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-emerald-100">
              Stok Kulkas Terbaca
            </p>
            <p className="mt-0.5 text-2xl font-extrabold">
              {pantryItems.length} Bahan
            </p>
          </div>
        </div>

        {expiringSoon.length > 0 && (
          <div className="mt-5 flex items-center gap-2.5 rounded-2xl bg-amber-500/20 px-4 py-3 text-xs font-medium text-amber-50 ring-1 ring-amber-300/30">
            <AlertCircle className="h-4 w-4 shrink-0 text-amber-200" />
            <span>
              Prioritas anti-mubazir:{" "}
              <strong>{expiringSoon.map((i) => i.name).join(", ")}</strong>{" "}
              hampir kedaluwarsa!
            </span>
          </div>
        )}
      </div>

      <form
        onSubmit={handleGenerate}
        className="rounded-3xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-6"
      >
        <div className="grid gap-5 sm:grid-cols-12">
          <div className="sm:col-span-4">
            <label
              htmlFor="budget-input"
              className="block text-xs font-bold uppercase tracking-wider text-slate-500"
            >
              Budget Belanja Tambahan
            </label>
            <div className="relative mt-2">
              <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-sm font-bold text-slate-400">
                Rp
              </span>
              <input
                id="budget-input"
                type="number"
                min={5000}
                step={5000}
                value={budget}
                onChange={(e) =>
                  setBudget(Math.max(0, Number(e.target.value) || 0))
                }
                className="w-full rounded-xl border border-slate-300 py-2.5 pl-10 pr-3.5 text-sm font-bold text-slate-900 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
              />
            </div>
            <div className="mt-2.5 flex flex-wrap gap-1.5">
              {[20000, 30000, 50000].map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => setBudget(preset)}
                  className={`rounded-lg px-2.5 py-1 text-[11px] font-semibold transition ${
                    budget === preset
                      ? "bg-emerald-600 text-white shadow-sm"
                      : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                  }`}
                >
                  Rp{preset / 1000}rb
                </button>
              ))}
            </div>
          </div>

          <div className="sm:col-span-3">
            <label
              htmlFor="portions-input"
              className="block text-xs font-bold uppercase tracking-wider text-slate-500"
            >
              Jumlah Porsi
            </label>
            <input
              id="portions-input"
              type="number"
              min={1}
              max={10}
              value={portions}
              onChange={(e) =>
                setPortions(Math.max(1, Number(e.target.value) || 1))
              }
              className="mt-2 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm font-bold text-slate-900 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
            />
            <p className="mt-2 text-[11px] text-slate-400">Untuk 1–10 orang</p>
          </div>

          <div className="sm:col-span-5">
            <label
              htmlFor="pref-input"
              className="block text-xs font-bold uppercase tracking-wider text-slate-500"
            >
              Preferensi / Catatan
            </label>
            <input
              id="pref-input"
              type="text"
              value={preference}
              onChange={(e) => setPreference(e.target.value)}
              placeholder="Misal: Anak-anak suka, tidak pedas"
              className="mt-2 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
            />
            <p className="mt-2 text-[11px] text-slate-400">
              Opsional: pantangan atau selera keluarga
            </p>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
          <p className="text-xs text-slate-500">
            AI akan memprioritaskan <strong>{expiringSoon.length} bahan</strong>{" "}
            yang hampir kedaluwarsa.
          </p>
          <button
            type="submit"
            disabled={loading}
            className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700 active:scale-[0.98] disabled:opacity-60"
          >
            {loading ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <ChefHat className="h-4 w-4" />
            )}
            {loading ? "Meracik Menu Hemat..." : "Buat Rencana Masak AI"}
          </button>
        </div>
      </form>

      {error && (
        <div className="rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          {error}
        </div>
      )}

      {plan && (
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="space-y-4 lg:col-span-2">
            <h3 className="text-base font-bold text-slate-800">
              Rencana Menu Hari Ini ({portions} Orang)
            </h3>
            <div className="grid gap-4">
              {plan.menus.map((menu, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition hover:shadow-md"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-lg bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-800">
                      {menu.time}
                    </span>
                    <span className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-600">
                      Est. Rp{menu.estimatedCost.toLocaleString("id-ID")}
                    </span>
                  </div>
                  <h4 className="mt-3 text-lg font-bold text-slate-900">
                    {menu.dishName}
                  </h4>
                  <p className="mt-1 text-sm leading-relaxed text-slate-600">
                    {menu.description}
                  </p>
                  {menu.usedFromPantry.length > 0 && (
                    <div className="mt-3.5 flex flex-wrap gap-1.5">
                      {menu.usedFromPantry.map((item, i) => (
                        <span
                          key={i}
                          className="inline-flex items-center gap-1 rounded-full bg-teal-50 px-2.5 py-0.5 text-xs font-medium text-teal-700 ring-1 ring-teal-200"
                        >
                          <CheckCircle2 className="h-3 w-3" />
                          {item}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm">
              <div className="flex items-center gap-2 text-slate-800">
                <ShoppingBag className="h-5 w-5 text-emerald-600" />
                <h3 className="text-base font-bold">Daftar Belanja Warung</h3>
              </div>
              <ul className="mt-4 divide-y divide-slate-100">
                {plan.shoppingList.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-center justify-between py-2.5 text-sm"
                  >
                    <div>
                      <p className="font-semibold text-slate-800">
                        {item.item}
                      </p>
                      <p className="text-xs text-slate-500">
                        Takaran: {item.warungUnit}
                      </p>
                    </div>
                    <span className="font-semibold text-slate-700">
                      Rp{item.estimatedPrice.toLocaleString("id-ID")}
                    </span>
                  </li>
                ))}
              </ul>
              <div className="mt-4 flex items-center justify-between border-t border-slate-200 pt-3">
                <span className="text-sm font-bold text-slate-700">
                  Total Belanja
                </span>
                <span className="text-lg font-extrabold text-emerald-600">
                  Rp{plan.totalShoppingCost.toLocaleString("id-ID")}
                </span>
              </div>
            </div>

            <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
              <p className="font-bold">Tips Hemat Dapur:</p>
              <p className="mt-1 leading-relaxed text-amber-800">
                {plan.savingsTip}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
