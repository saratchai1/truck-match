"use client";

import { commonDestinations, industrialEstates } from "@/data/mockData";
import type { SearchInput, TripMatch } from "@/types/logistics";
import { Building2, Factory, MapPinned, Route, Ship, Truck } from "lucide-react";

type Props = {
  search: SearchInput;
  selectedTrip?: TripMatch;
};

export function RouteMap({ search, selectedTrip }: Props) {
  const origin = industrialEstates.find((estate) => estate.name === search.origin);
  const destination = commonDestinations.find((item) => item.name === search.destination);
  const nearbyOrigin = selectedTrip ? industrialEstates.find((estate) => estate.name === selectedTrip.origin) : undefined;

  return (
    <div className="rounded-lg border border-slate-200 bg-[#f8fbff] p-5 shadow-sm">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-black uppercase tracking-[0.2em] text-sky-700">Map / Route Visualization</p>
          <h3 className="mt-2 text-xl font-black text-slate-950">IEAT Industrial Estate Network</h3>
        </div>
        <span className="inline-flex w-fit items-center gap-2 rounded-md bg-white px-3 py-2 text-sm font-black text-slate-700 shadow-sm">
          <Route className="size-4 text-emerald-600" aria-hidden />
          Shared Logistics Pool
        </span>
      </div>

      <div className="relative mt-5 min-h-[300px] overflow-hidden rounded-md border border-sky-100 bg-white p-4 logistics-grid">
        <div className="absolute left-[12%] top-[18%]">
          <Node icon={Factory} title="ต้นทาง" label={origin?.name ?? search.origin} tone="sky" />
        </div>
        <div className="absolute right-[10%] top-[18%]">
          <Node icon={destination?.type === "Port" ? Ship : MapPinned} title="ปลายทาง" label={destination?.name ?? search.destination} tone="emerald" />
        </div>
        <div className="absolute left-[18%] right-[18%] top-[33%] h-1 route-dash" />
        <div className="absolute left-[45%] top-[25%] flex -translate-x-1/2 items-center gap-2 rounded-md bg-slate-950 px-3 py-2 text-xs font-black text-white shadow-lg">
          <Truck className="size-4 text-emerald-300" aria-hidden />
          Selected route
        </div>

        <div className="absolute bottom-[15%] left-[20%] right-[12%] h-1 border-t-2 border-dashed border-amber-400" />
        <div className="absolute bottom-[9%] left-[16%]">
          <Node icon={Building2} title="รถเที่ยวเปล่าใกล้เคียง" label={nearbyOrigin?.name ?? selectedTrip?.origin ?? "รอผลการค้นหา"} tone="amber" compact />
        </div>
        <div className="absolute bottom-[9%] right-[10%] rounded-md border border-emerald-100 bg-emerald-50 px-3 py-2 text-xs font-black text-emerald-700">
          ผ่านเส้นทางใกล้เคียง
        </div>
      </div>
    </div>
  );
}

function Node({
  icon: Icon,
  title,
  label,
  tone,
  compact = false,
}: {
  icon: typeof Factory;
  title: string;
  label: string;
  tone: "sky" | "emerald" | "amber";
  compact?: boolean;
}) {
  const toneClasses = {
    sky: "bg-sky-100 text-sky-700 border-sky-200",
    emerald: "bg-emerald-100 text-emerald-700 border-emerald-200",
    amber: "bg-amber-100 text-amber-700 border-amber-200",
  };

  return (
    <div className={`max-w-[220px] rounded-md border bg-white p-3 shadow-sm ${compact ? "max-w-[250px]" : ""}`}>
      <div className="flex items-start gap-3">
        <span className={`flex size-10 shrink-0 items-center justify-center rounded-md border ${toneClasses[tone]}`}>
          <Icon className="size-5" aria-hidden />
        </span>
        <div className="min-w-0">
          <p className="text-xs font-black text-slate-500">{title}</p>
          <p className="mt-1 text-sm font-black leading-5 text-slate-950">{label}</p>
        </div>
      </div>
    </div>
  );
}
