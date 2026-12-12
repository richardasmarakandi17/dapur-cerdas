import { useState, useEffect } from "react";
import {
  UtensilsCrossed,
  Calculator,
  Package,
  Tag,
  Users,
  Sparkles,
  AlertTriangle,
  BookmarkCheck,
} from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { ClearanceDeal, GroupBuyDeal, PantryItem, TabId } from "./types";
import {
  INITIAL_CLEARANCE_DEALS,
  INITIAL_GROUP_BUYS,
  INITIAL_PANTRY_ITEMS,
} from "./constants";
import { MealPrepView } from "./components/MealPrepView";
import { CookVsBuyView } from "./components/CookVsBuyView";
import { PantryView } from "./components/PantryView";
import { ClearanceView } from "./components/ClearanceView";
import { GroupBuyView } from "./components/GroupBuyView";

function loadStored<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function saveStored<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota or private-mode errors
  }
}

export function App() {
  const [activeTab, setActiveTab] = useState<TabId>(TabId.MEAL_PREP);
  const [pantryItems, setPantryItems] = useState<PantryItem[]>(() =>
    loadStored("dc26_pantry", INITIAL_PANTRY_ITEMS),
  );
  const [clearanceDeals, setClearanceDeals] = useState<ClearanceDeal[]>(() =>
    loadStored("dc26_clearance", INITIAL_CLEARANCE_DEALS),
  );
  const [groupBuys, setGroupBuys] = useState<GroupBuyDeal[]>(() =>
    loadStored("dc26_grosir", INITIAL_GROUP_BUYS),
  );

  useEffect(() => {
    saveStored("dc26_pantry", pantryItems);
  }, [pantryItems]);

  useEffect(() => {
    saveStored("dc26_clearance", clearanceDeals);
  }, [clearanceDeals]);

  useEffect(() => {
    saveStored("dc26_grosir", groupBuys);
  }, [groupBuys]);

  const expiringCount = pantryItems.filter((i) => i.expiryDaysLeft <= 3).length;
  const bookedClearanceCount = clearanceDeals.filter((d) => d.booked).length;
  const joinedGroupBuyCount = groupBuys.filter((g) => g.joined).length;

  const handleAddPantryItem = (item: PantryItem) => {
    setPantryItems((prev) => [item, ...prev]);
  };

  const handleUpdateQty = (id: string, delta: number) => {
    setPantryItems((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;
        const nextQty = Math.max(0, item.quantity + delta);
        return { ...item, quantity: nextQty, isLowStock: nextQty <= 1 };
      }),
    );
  };

  const handleDeletePantryItem = (id: string) => {
    setPantryItems((prev) => prev.filter((item) => item.id !== id));
  };

  const handleToggleBookClearance = (id: string) => {
    setClearanceDeals((prev) =>
      prev.map((deal) =>
        deal.id === id
          ? {
              ...deal,
              booked: !deal.booked,
              stockLeft: deal.booked
                ? deal.stockLeft + 1
                : Math.max(0, deal.stockLeft - 1),
            }
          : deal,
      ),
    );
  };

  const handleToggleJoinGroupBuy = (id: string) => {
    setGroupBuys((prev) =>
      prev.map((deal) =>
        deal.id === id
          ? {
              ...deal,
              joined: !deal.joined,
              currentParticipants: deal.joined
                ? Math.max(0, deal.currentParticipants - 1)
                : Math.min(
                    deal.targetParticipants,
                    deal.currentParticipants + 1,
                  ),
            }
          : deal,
      ),
    );
  };

  const navItems = [
    { id: TabId.MEAL_PREP, label: "AI Meal Prep", icon: Sparkles },
    { id: TabId.CALCULATOR, label: "Masak vs Beli", icon: Calculator },
    {
      id: TabId.PANTRY,
      label: "Stok Dapur",
      icon: Package,
      badge: expiringCount,
    },
    {
      id: TabId.CLEARANCE,
      label: "Cuci Gudang",
      icon: Tag,
      badge: bookedClearanceCount,
    },
    {
      id: TabId.GROSIR,
      label: "Patungan RT",
      icon: Users,
      badge: joinedGroupBuyCount,
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 pb-24 sm:pb-12">
      <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <div className="flex shrink-0 items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-600 to-teal-600 text-white shadow-sm">
              <UtensilsCrossed className="h-5 w-5" />
            </div>
            <div>
              <h1 className="whitespace-nowrap text-base font-extrabold tracking-tight text-slate-900 sm:text-lg">
                DapurCerdas <span className="text-emerald-600">2026</span>
              </h1>
              <p className="hidden text-[11px] font-medium text-slate-500 lg:block">
                Daily Solver Dapur, Kulkas &amp; Belanja Rumah Tangga
              </p>
            </div>
          </div>

          <nav
            className="hidden items-center gap-1 overflow-x-auto rounded-2xl bg-slate-100/80 p-1 md:flex"
            aria-label="Navigasi Utama"
          >
            {navItems.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl px-2.5 py-1.5 text-xs font-semibold transition active:scale-[0.98] lg:px-3.5 lg:py-2 ${
                    isActive
                      ? "bg-white text-emerald-700 shadow-sm ring-1 ring-slate-200/60"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  <Icon
                    className={`h-4 w-4 shrink-0 ${isActive ? "text-emerald-600" : "text-slate-400"}`}
                  />
                  <span>{tab.label}</span>
                  {tab.badge && tab.badge > 0 ? (
                    <span
                      className={`ml-0.5 rounded-full px-1.5 py-0.5 text-[10px] font-bold leading-none ${
                        isActive
                          ? "bg-emerald-100 text-emerald-700"
                          : "bg-amber-100 text-amber-800"
                      }`}
                    >
                      {tab.badge}
                    </span>
                  ) : null}
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-6 px-4 py-6 sm:px-6">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <button
            type="button"
            onClick={() => setActiveTab(TabId.PANTRY)}
            className="flex items-center justify-between rounded-2xl border border-slate-200/80 bg-white px-4 py-3 text-left shadow-sm transition hover:border-amber-300 hover:shadow-md"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
                <AlertTriangle className="h-4 w-4" />
              </div>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                  Hampir Kedaluwarsa
                </p>
                <p className="text-sm font-bold text-slate-800">
                  {expiringCount} Bahan di Kulkas
                </p>
              </div>
            </div>
            <span className="text-xs font-semibold text-amber-700">
              Cek &rarr;
            </span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab(TabId.CLEARANCE)}
            className="flex items-center justify-between rounded-2xl border border-slate-200/80 bg-white px-4 py-3 text-left shadow-sm transition hover:border-emerald-300 hover:shadow-md"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                <BookmarkCheck className="h-4 w-4" />
              </div>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                  Promo Cuci Gudang
                </p>
                <p className="text-sm font-bold text-slate-800">
                  {bookedClearanceCount} Di-booking
                </p>
              </div>
            </div>
            <span className="text-xs font-semibold text-emerald-700">
              Lihat &rarr;
            </span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab(TabId.GROSIR)}
            className="flex items-center justify-between rounded-2xl border border-slate-200/80 bg-white px-4 py-3 text-left shadow-sm transition hover:border-teal-300 hover:shadow-md"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-teal-50 text-teal-600">
                <Users className="h-4 w-4" />
              </div>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                  Patungan Grosir RT
                </p>
                <p className="text-sm font-bold text-slate-800">
                  {joinedGroupBuyCount} Diikuti
                </p>
              </div>
            </div>
            <span className="text-xs font-semibold text-teal-700">
              Buka &rarr;
            </span>
          </button>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.16, ease: "easeOut" }}
          >
            {activeTab === TabId.MEAL_PREP && (
              <MealPrepView pantryItems={pantryItems} />
            )}
            {activeTab === TabId.CALCULATOR && <CookVsBuyView />}
            {activeTab === TabId.PANTRY && (
              <PantryView
                items={pantryItems}
                onAddItem={handleAddPantryItem}
                onUpdateQty={handleUpdateQty}
                onDeleteItem={handleDeletePantryItem}
              />
            )}
            {activeTab === TabId.CLEARANCE && (
              <ClearanceView
                deals={clearanceDeals}
                onToggleBook={handleToggleBookClearance}
              />
            )}
            {activeTab === TabId.GROSIR && (
              <GroupBuyView
                deals={groupBuys}
                onToggleJoin={handleToggleJoinGroupBuy}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      <nav
        className="fixed bottom-0 left-0 right-0 z-30 flex items-center justify-around border-t border-slate-200 bg-white/95 px-2 py-2 backdrop-blur-md md:hidden"
        aria-label="Navigasi Bawah"
      >
        {navItems.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`relative flex flex-col items-center gap-0.5 rounded-xl px-2.5 py-1 text-[10px] font-semibold transition ${
                isActive ? "bg-emerald-50 text-emerald-700" : "text-slate-500"
              }`}
            >
              <Icon className="h-5 w-5" />
              <span>{tab.label}</span>
              {tab.badge && tab.badge > 0 ? (
                <span className="absolute right-1 top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-amber-500 text-[9px] font-bold text-white">
                  {tab.badge}
                </span>
              ) : null}
            </button>
          );
        })}
      </nav>
    </div>
  );
}

export default App;
