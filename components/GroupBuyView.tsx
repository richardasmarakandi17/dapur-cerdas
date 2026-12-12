import React from "react";
import { Users, MapPin, Clock, CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";
import { GroupBuyDeal } from "../types";

interface GroupBuyViewProps {
  deals: GroupBuyDeal[];
  onToggleJoin: (id: string) => void;
}

export const GroupBuyView: React.FC<GroupBuyViewProps> = ({
  deals,
  onToggleJoin,
}) => {
  return (
    <div className="space-y-6">
      <div className="rounded-3xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-6">
        <h2 className="text-xl font-bold text-slate-900">
          Patungan Beli Grosir / Pasar Induk
        </h2>
        <p className="mt-1 text-xs text-slate-500">
          Beli bahan pokok langsung dari pasar induk bareng tetangga satu RT/RW.
          Harga lebih murah 20–35% tanpa takut bahan busuk!
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {deals.map((deal) => {
          const progress = Math.min(
            100,
            Math.round(
              (deal.currentParticipants / deal.targetParticipants) * 100,
            ),
          );
          const savings =
            deal.retailPricePerShare - deal.wholesalePricePerShare;

          return (
            <div
              key={deal.id}
              className="flex flex-col justify-between rounded-3xl border border-slate-200/80 bg-white p-5 shadow-sm transition hover:shadow-md"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-lg bg-emerald-100 px-2.5 py-1 text-xs font-bold text-emerald-800">
                    Hemat Rp{savings.toLocaleString("id-ID")}
                  </span>
                  <span className="text-xs font-semibold text-slate-500">
                    {deal.unitPerShare}
                  </span>
                </div>

                <h3 className="mt-3.5 text-base font-bold text-slate-900">
                  {deal.itemName}
                </h3>

                <div className="mt-3 space-y-1.5 text-xs text-slate-500">
                  <p className="flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-emerald-600" />{" "}
                    {deal.locationRT}
                  </p>
                  <p className="flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5 text-amber-600" /> Tutup:{" "}
                    {deal.deadline}
                  </p>
                </div>

                <div className="mt-4">
                  <div className="flex items-center justify-between text-xs font-semibold">
                    <span className="flex items-center gap-1 text-slate-700">
                      <Users className="h-3.5 w-3.5 text-emerald-600" />
                      {deal.currentParticipants}/{deal.targetParticipants}{" "}
                      Tetangga
                    </span>
                    <span className="text-emerald-600">{progress}%</span>
                  </div>
                  <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-slate-100">
                    <motion.div
                      className="h-full rounded-full bg-emerald-500"
                      initial={{ width: 0 }}
                      animate={{ width: `${progress}%` }}
                      transition={{ duration: 0.4, ease: "easeOut" }}
                    />
                  </div>
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                <div>
                  <p className="text-xs text-slate-400 line-through">
                    Rp{deal.retailPricePerShare.toLocaleString("id-ID")}
                  </p>
                  <p className="text-lg font-extrabold text-slate-900">
                    Rp{deal.wholesalePricePerShare.toLocaleString("id-ID")}
                  </p>
                </div>
                <button
                  onClick={() => onToggleJoin(deal.id)}
                  disabled={
                    !deal.joined &&
                    deal.currentParticipants >= deal.targetParticipants
                  }
                  className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-sm font-semibold transition active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50 ${
                    deal.joined
                      ? "bg-emerald-100 text-emerald-800 hover:bg-emerald-200"
                      : "bg-emerald-600 text-white hover:bg-emerald-700"
                  }`}
                >
                  {deal.joined && <CheckCircle2 className="h-4 w-4" />}
                  {deal.joined
                    ? "Ikut Patungan"
                    : deal.currentParticipants >= deal.targetParticipants
                      ? "Kuota Penuh"
                      : "Gabung"}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
