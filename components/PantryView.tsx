import React, { useState } from "react";
import { Plus, Trash2, AlertTriangle, CheckCircle, Search } from "lucide-react";
import { PantryItem } from "../types";

interface PantryViewProps {
  items: PantryItem[];
  onAddItem: (item: PantryItem) => void;
  onUpdateQty: (id: string, delta: number) => void;
  onDeleteItem: (id: string) => void;
}

export const PantryView: React.FC<PantryViewProps> = ({
  items,
  onAddItem,
  onUpdateQty,
  onDeleteItem,
}) => {
  const [name, setName] = useState("");
  const [category, setCategory] =
    useState<PantryItem["category"]>("Sayur & Buah");
  const [quantity, setQuantity] = useState(1);
  const [unit, setUnit] = useState("pcs");
  const [expiryDaysLeft, setExpiryDaysLeft] = useState(5);
  const [filterCategory, setFilterCategory] = useState<string>("Semua");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const expiringCount = items.filter((i) => i.expiryDaysLeft <= 3).length;
  const lowStockCount = items.filter(
    (i) => i.isLowStock || i.quantity <= 1,
  ).length;

  const categories = [
    "Semua",
    "Sayur & Buah",
    "Protein",
    "Bumbu & Sembako",
    "Lainnya",
  ];
  const filteredItems = items.filter((item) => {
    const matchCategory =
      filterCategory === "Semua" || item.category === filterCategory;
    const matchSearch = item.name
      .toLowerCase()
      .includes(searchQuery.trim().toLowerCase());
    return matchCategory && matchSearch;
  });

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    const safeQty = Math.max(1, quantity || 1);
    const safeExpiry = Math.max(1, expiryDaysLeft || 1);
    onAddItem({
      id: `p-${Date.now()}`,
      name: name.trim(),
      category,
      quantity: safeQty,
      unit: unit.trim() || "pcs",
      expiryDaysLeft: safeExpiry,
      isLowStock: safeQty <= 1,
    });
    setName("");
    setQuantity(1);
  };

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm">
          <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
            Total Stok Dapur
          </p>
          <p className="mt-1 text-2xl font-extrabold text-slate-900">
            {items.length} Bahan
          </p>
        </div>
        <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-4 shadow-sm">
          <p className="text-xs font-bold uppercase tracking-wider text-amber-700">
            Hampir Kedaluwarsa (&le;3 Hari)
          </p>
          <p className="mt-1 text-2xl font-extrabold text-amber-800">
            {expiringCount} Bahan
          </p>
        </div>
        <div className="rounded-2xl border border-rose-200 bg-rose-50/70 p-4 shadow-sm">
          <p className="text-xs font-bold uppercase tracking-wider text-rose-700">
            Stok Menipis
          </p>
          <p className="mt-1 text-2xl font-extrabold text-rose-800">
            {lowStockCount} Bahan
          </p>
        </div>
      </div>

      <form
        onSubmit={handleAdd}
        className="rounded-3xl border border-slate-200/80 bg-white p-5 shadow-sm"
      >
        <h3 className="text-sm font-bold text-slate-800">Tambah Stok Baru</h3>
        <div className="mt-3 grid gap-3 sm:grid-cols-12">
          <div className="sm:col-span-4">
            <label
              htmlFor="pantry-name"
              className="block text-[11px] font-semibold text-slate-500"
            >
              Nama Bahan
            </label>
            <input
              id="pantry-name"
              type="text"
              placeholder="Misal: Tahu Putih"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none"
            />
          </div>

          <div className="sm:col-span-3">
            <label
              htmlFor="pantry-cat"
              className="block text-[11px] font-semibold text-slate-500"
            >
              Kategori
            </label>
            <select
              id="pantry-cat"
              value={category}
              onChange={(e) =>
                setCategory(e.target.value as PantryItem["category"])
              }
              className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none"
            >
              <option value="Sayur & Buah">Sayur &amp; Buah</option>
              <option value="Protein">Protein</option>
              <option value="Bumbu & Sembako">Bumbu &amp; Sembako</option>
              <option value="Lainnya">Lainnya</option>
            </select>
          </div>

          <div className="sm:col-span-2">
            <label
              htmlFor="pantry-qty"
              className="block text-[11px] font-semibold text-slate-500"
            >
              Jumlah &amp; Satuan
            </label>
            <div className="mt-1 flex gap-1.5">
              <input
                id="pantry-qty"
                type="number"
                min={1}
                value={quantity}
                onChange={(e) =>
                  setQuantity(Math.max(1, Number(e.target.value) || 1))
                }
                className="w-16 rounded-xl border border-slate-300 px-2.5 py-2 text-sm focus:border-emerald-500 focus:outline-none"
              />
              <input
                type="text"
                aria-label="Satuan"
                placeholder="pcs"
                value={unit}
                onChange={(e) => setUnit(e.target.value)}
                className="w-full rounded-xl border border-slate-300 px-2.5 py-2 text-sm focus:border-emerald-500 focus:outline-none"
              />
            </div>
          </div>

          <div className="sm:col-span-3">
            <label
              htmlFor="pantry-exp"
              className="block text-[11px] font-semibold text-slate-500"
            >
              Sisa Hari Kedaluwarsa
            </label>
            <div className="mt-1 flex gap-2">
              <input
                id="pantry-exp"
                type="number"
                min={1}
                value={expiryDaysLeft}
                onChange={(e) =>
                  setExpiryDaysLeft(Math.max(1, Number(e.target.value) || 1))
                }
                className="w-20 rounded-xl border border-slate-300 px-2.5 py-2 text-sm focus:border-emerald-500 focus:outline-none"
              />
              <button
                type="submit"
                className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-emerald-600 px-3 py-2 text-sm font-semibold text-white transition hover:bg-emerald-700 active:scale-[0.98]"
              >
                <Plus className="h-4 w-4" /> Tambah
              </button>
            </div>
          </div>
        </div>
      </form>

      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div className="flex flex-wrap gap-1.5">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setFilterCategory(cat)}
              className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
                filterCategory === cat
                  ? "bg-emerald-600 text-white shadow-sm"
                  : "bg-white text-slate-600 ring-1 ring-slate-200 hover:bg-slate-100"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cari bahan di kulkas..."
            aria-label="Cari bahan di kulkas"
            className="w-full rounded-xl border border-slate-200 bg-white py-2 pl-9 pr-3 text-xs text-slate-800 focus:border-emerald-500 focus:outline-none"
          />
        </div>
      </div>

      <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
        {filteredItems.map((item) => {
          const isUrgent = item.expiryDaysLeft <= 3;
          return (
            <div
              key={item.id}
              className={`flex flex-col justify-between rounded-2xl border p-4 shadow-sm transition hover:shadow-md ${
                isUrgent
                  ? "border-amber-300 bg-amber-50/40"
                  : "border-slate-200/80 bg-white"
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                    {item.category}
                  </span>
                  <h4 className="mt-0.5 text-base font-bold text-slate-900">
                    {item.name}
                  </h4>
                </div>
                <button
                  onClick={() => onDeleteItem(item.id)}
                  className="rounded-lg p-1.5 text-slate-400 transition hover:bg-red-50 hover:text-red-600"
                  aria-label={`Hapus ${item.name}`}
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3">
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => onUpdateQty(item.id, -1)}
                    aria-label={`Kurangi ${item.name}`}
                    className="flex h-7 w-7 items-center justify-center rounded-lg border border-slate-300 bg-white text-sm font-bold text-slate-700 transition hover:bg-slate-100"
                  >
                    -
                  </button>
                  <span className="min-w-[4rem] text-center text-sm font-bold text-slate-800">
                    {item.quantity} {item.unit}
                  </span>
                  <button
                    onClick={() => onUpdateQty(item.id, 1)}
                    aria-label={`Tambah ${item.name}`}
                    className="flex h-7 w-7 items-center justify-center rounded-lg border border-slate-300 bg-white text-sm font-bold text-slate-700 transition hover:bg-slate-100"
                  >
                    +
                  </button>
                </div>

                <span
                  className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold ${
                    isUrgent
                      ? "bg-amber-100 text-amber-800"
                      : "bg-emerald-100 text-emerald-800"
                  }`}
                >
                  {isUrgent ? (
                    <AlertTriangle className="h-3 w-3" />
                  ) : (
                    <CheckCircle className="h-3 w-3" />
                  )}
                  Sisa {item.expiryDaysLeft} hari
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
