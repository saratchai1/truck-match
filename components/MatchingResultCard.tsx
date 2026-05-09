"use client";

import { formatNumber, formatThaiBaht } from "@/lib/calculations";
import type { TripMatch } from "@/types/logistics";
import { BadgeCheck, Clock3, Leaf, MapPinned, ShieldCheck, Tag, Truck } from "lucide-react";

type Props = {
  match: TripMatch;
  onBook: () => void;
};

export function MatchingResultCard({ match, onBook }: Props) {
  return (
    <article className="rounded-md border border-slate-200 bg-white p-5 shadow-sm transition hover:border-sky-200 hover:shadow-md">
      <div className="flex flex-col gap-4 xl:flex-row xl:items-start xl:justify-between">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`inline-flex items-center gap-2 rounded-md px-3 py-1.5 text-xs font-black ${
                match.matchType === "ตรงเส้นทาง" ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-amber-700"
              }`}
            >
              <BadgeCheck className="size-3.5" aria-hidden />
              {match.matchType}
            </span>
            <span className="inline-flex items-center gap-2 rounded-md bg-slate-50 px-3 py-1.5 text-xs font-black text-slate-600">
              <ShieldCheck className="size-3.5 text-sky-600" aria-hidden />
              Verified Transport Partner
            </span>
          </div>
          <h4 className="mt-3 text-xl font-black text-slate-950">{match.origin} → {match.destination}</h4>
          <p className="mt-1 text-sm leading-6 text-slate-500">{match.routeNote}</p>
          <p className="mt-1 text-xs font-bold text-slate-400">Route Similarity Matching: {match.similarityNote}</p>
        </div>

        <button
          type="button"
          onClick={onBook}
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-md bg-slate-950 px-4 py-3 text-sm font-black text-white shadow-sm transition hover:bg-slate-800"
        >
          <Truck className="size-4" aria-hidden />
          จองเที่ยวเปล่านี้
        </button>
      </div>

      <div className="mt-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <Metric icon={Truck} label="บริษัทขนส่ง / ประเภทรถ" value={match.company} subValue={match.truckType} />
        <Metric icon={Clock3} label="เวลาว่างรับงาน" value={`${match.availableDate} เวลา ${match.availableTime}`} subValue={`${match.remainingCapacityTon} ตันคงเหลือ`} />
        <Metric icon={MapPinned} label="ระยะทางโดยประมาณ" value={`${formatNumber(match.distanceKm)} กม.`} subValue={`คะแนน ${match.reliabilityScore.toFixed(1)} / 5.0`} />
        <Metric icon={Leaf} label="CO2 ที่ลดได้" value={`${formatNumber(match.co2ReducedKg, 1)} kgCO2`} subValue="Carbon Saving Estimator" />
      </div>

      <div className="mt-5 grid gap-3 rounded-md border border-emerald-100 bg-emerald-50 p-4 sm:grid-cols-4">
        <PriceMetric label="ราคาปกติ" value={formatThaiBaht(match.normalPrice)} />
        <PriceMetric label="ราคาเที่ยวเปล่า" value={formatThaiBaht(match.emptyTripPrice)} strong />
        <PriceMetric label="เงินที่ประหยัดได้" value={formatThaiBaht(match.savingAmount)} strong />
        <PriceMetric label="% ที่ถูกลง" value={`${formatNumber(match.savingPercent, 1)}%`} strong />
      </div>
    </article>
  );
}

function Metric({
  icon: Icon,
  label,
  value,
  subValue,
}: {
  icon: typeof Tag;
  label: string;
  value: string;
  subValue: string;
}) {
  return (
    <div className="rounded-md border border-slate-100 bg-slate-50 p-3">
      <div className="flex items-center gap-2 text-xs font-black text-slate-500">
        <Icon className="size-4 text-sky-600" aria-hidden />
        {label}
      </div>
      <p className="mt-2 break-words text-sm font-black text-slate-950">{value}</p>
      <p className="mt-1 text-xs font-semibold text-slate-500">{subValue}</p>
    </div>
  );
}

function PriceMetric({ label, value, strong = false }: { label: string; value: string; strong?: boolean }) {
  return (
    <div>
      <p className="text-xs font-black text-emerald-700">{label}</p>
      <p className={`mt-1 text-lg font-black ${strong ? "text-emerald-950" : "text-slate-700"}`}>{value}</p>
    </div>
  );
}
