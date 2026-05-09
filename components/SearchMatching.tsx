"use client";

import { BookingModal } from "@/components/BookingModal";
import { MatchingResultCard } from "@/components/MatchingResultCard";
import { RouteMap } from "@/components/RouteMap";
import { commonDestinations, industrialEstates } from "@/data/mockData";
import { findMatches } from "@/lib/calculations";
import type { GoodsType, SearchInput, TripMatch, TruckType } from "@/types/logistics";
import { CalendarDays, Factory, Filter, Package, Scale, Search, Truck } from "lucide-react";
import { FormEvent, useMemo, useState } from "react";

const truckTypes: TruckType[] = ["รถ 4 ล้อ", "รถ 6 ล้อ", "รถ 10 ล้อ", "รถเทรลเลอร์", "รถตู้คอนเทนเนอร์"];

const goodsTypes: GoodsType[] = [
  "ชิ้นส่วนยานยนต์",
  "สินค้าอุปโภคบริโภค",
  "อาหารและเครื่องดื่ม",
  "สินค้าอิเล็กทรอนิกส์",
  "เคมีภัณฑ์ไม่อันตราย",
  "บรรจุภัณฑ์",
];

const scenarioButtons: Array<{ label: string; input: SearchInput }> = [
  {
    label: "บางปู → แหลมฉบัง",
    input: {
      origin: "นิคมอุตสาหกรรมบางปู",
      destination: "ท่าเรือแหลมฉบัง",
      date: "2026-05-09",
      truckType: "รถตู้คอนเทนเนอร์",
      weightTon: 18,
      goodsType: "ชิ้นส่วนยานยนต์",
    },
  },
  {
    label: "ลาดกระบัง → ICD",
    input: {
      origin: "นิคมอุตสาหกรรมลาดกระบัง",
      destination: "ICD ลาดกระบัง",
      date: "2026-05-09",
      truckType: "รถ 6 ล้อ",
      weightTon: 4.5,
      goodsType: "บรรจุภัณฑ์",
    },
  },
  {
    label: "มาบตาพุด → ท่าเรือ",
    input: {
      origin: "นิคมอุตสาหกรรมมาบตาพุด",
      destination: "ท่าเรือแหลมฉบัง",
      date: "2026-05-09",
      truckType: "รถเทรลเลอร์",
      weightTon: 25,
      goodsType: "เคมีภัณฑ์ไม่อันตราย",
    },
  },
  {
    label: "สงขลา → สะเดา",
    input: {
      origin: "นิคมอุตสาหกรรมภาคใต้ (สงขลา)",
      destination: "ด่านสะเดา",
      date: "2026-05-09",
      truckType: "รถ 10 ล้อ",
      weightTon: 12,
      goodsType: "อาหารและเครื่องดื่ม",
    },
  },
  {
    label: "ลำพูน → วังน้อย",
    input: {
      origin: "นิคมอุตสาหกรรมภาคเหนือ (ลำพูน)",
      destination: "DC วังน้อย",
      date: "2026-05-09",
      truckType: "รถ 10 ล้อ",
      weightTon: 10,
      goodsType: "สินค้าอิเล็กทรอนิกส์",
    },
  },
];

const defaultInput = scenarioButtons[0].input;

export function SearchMatching() {
  const [input, setInput] = useState<SearchInput>(defaultInput);
  const [matches, setMatches] = useState<TripMatch[]>(() => findMatches(defaultInput));
  const [selectedTrip, setSelectedTrip] = useState<TripMatch | null>(null);
  const [lastSearch, setLastSearch] = useState<SearchInput>(defaultInput);

  const estatesByRegion = useMemo(() => {
    return industrialEstates.reduce<Record<string, typeof industrialEstates>>((acc, estate) => {
      acc[estate.region] = acc[estate.region] ? [...acc[estate.region], estate] : [estate];
      return acc;
    }, {});
  }, []);

  function updateInput<Key extends keyof SearchInput>(key: Key, value: SearchInput[Key]) {
    setInput((current) => ({ ...current, [key]: value }));
  }

  function submitSearch(event?: FormEvent<HTMLFormElement>) {
    event?.preventDefault();
    const nextMatches = findMatches(input);
    setLastSearch(input);
    setMatches(nextMatches);
    setSelectedTrip(null);
  }

  function applyScenario(nextInput: SearchInput) {
    setInput(nextInput);
    setLastSearch(nextInput);
    setMatches(findMatches(nextInput));
    setSelectedTrip(null);
  }

  return (
    <section id="matching" className="bg-white px-4 py-14 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-8 lg:grid-cols-[0.82fr_1.18fr]">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.22em] text-emerald-700">Factory-to-Port Route Matching</p>
            <h2 className="mt-3 text-3xl font-black text-slate-950 sm:text-4xl">ค้นหาและจับคู่รถเที่ยวเปล่า</h2>
            <p className="mt-3 text-base leading-7 text-slate-600">
              กรอกความต้องการขนส่งของโรงงาน ระบบจะเทียบต้นทาง ปลายทาง ประเภทรถ วันที่ และน้ำหนักสินค้า ถ้าไม่มี match ตรงจะเสนอเส้นทางใกล้เคียงในภูมิภาคเดียวกัน
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {scenarioButtons.map((scenario) => (
                <button
                  key={scenario.label}
                  type="button"
                  onClick={() => applyScenario(scenario.input)}
                  className="rounded-md border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-bold text-slate-700 transition hover:border-sky-200 hover:bg-sky-50 hover:text-sky-700"
                >
                  {scenario.label}
                </button>
              ))}
            </div>

            <form onSubmit={submitSearch} className="mt-6 rounded-md border border-slate-200 bg-[#f8fbff] p-5 shadow-sm">
              <div className="grid gap-4">
                <label className="grid gap-2">
                  <span className="flex items-center gap-2 text-sm font-bold text-slate-700">
                    <Factory className="size-4 text-sky-600" aria-hidden />
                    ต้นทาง
                  </span>
                  <select
                    value={input.origin}
                    onChange={(event) => updateInput("origin", event.target.value)}
                    className="min-h-12 rounded-md border border-slate-200 bg-white px-3 text-sm font-semibold text-slate-800 outline-none transition focus:border-sky-500 focus:ring-4 focus:ring-sky-100"
                  >
                    {Object.entries(estatesByRegion).map(([region, estates]) => (
                      <optgroup key={region} label={region}>
                        {estates.map((estate) => (
                          <option key={estate.name} value={estate.name}>
                            {estate.name}
                          </option>
                        ))}
                      </optgroup>
                    ))}
                  </select>
                </label>

                <label className="grid gap-2">
                  <span className="flex items-center gap-2 text-sm font-bold text-slate-700">
                    <Filter className="size-4 text-sky-600" aria-hidden />
                    ปลายทาง
                  </span>
                  <select
                    value={input.destination}
                    onChange={(event) => updateInput("destination", event.target.value)}
                    className="min-h-12 rounded-md border border-slate-200 bg-white px-3 text-sm font-semibold text-slate-800 outline-none transition focus:border-sky-500 focus:ring-4 focus:ring-sky-100"
                  >
                    {commonDestinations.map((destination) => (
                      <option key={destination.name} value={destination.name}>
                        {destination.name}
                      </option>
                    ))}
                  </select>
                </label>

                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="grid gap-2">
                    <span className="flex items-center gap-2 text-sm font-bold text-slate-700">
                      <CalendarDays className="size-4 text-sky-600" aria-hidden />
                      วันที่ต้องการขนส่ง
                    </span>
                    <input
                      type="date"
                      value={input.date}
                      onChange={(event) => updateInput("date", event.target.value)}
                      className="min-h-12 rounded-md border border-slate-200 bg-white px-3 text-sm font-semibold text-slate-800 outline-none transition focus:border-sky-500 focus:ring-4 focus:ring-sky-100"
                    />
                  </label>

                  <label className="grid gap-2">
                    <span className="flex items-center gap-2 text-sm font-bold text-slate-700">
                      <Truck className="size-4 text-sky-600" aria-hidden />
                      ประเภทรถ
                    </span>
                    <select
                      value={input.truckType}
                      onChange={(event) => updateInput("truckType", event.target.value as TruckType)}
                      className="min-h-12 rounded-md border border-slate-200 bg-white px-3 text-sm font-semibold text-slate-800 outline-none transition focus:border-sky-500 focus:ring-4 focus:ring-sky-100"
                    >
                      {truckTypes.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="grid gap-2">
                    <span className="flex items-center gap-2 text-sm font-bold text-slate-700">
                      <Scale className="size-4 text-sky-600" aria-hidden />
                      น้ำหนักสินค้า
                    </span>
                    <input
                      type="number"
                      min="0.1"
                      step="0.1"
                      value={input.weightTon}
                      onChange={(event) => updateInput("weightTon", Number(event.target.value))}
                      className="min-h-12 rounded-md border border-slate-200 bg-white px-3 text-sm font-semibold text-slate-800 outline-none transition focus:border-sky-500 focus:ring-4 focus:ring-sky-100"
                    />
                  </label>

                  <label className="grid gap-2">
                    <span className="flex items-center gap-2 text-sm font-bold text-slate-700">
                      <Package className="size-4 text-sky-600" aria-hidden />
                      ประเภทสินค้า
                    </span>
                    <select
                      value={input.goodsType}
                      onChange={(event) => updateInput("goodsType", event.target.value as GoodsType)}
                      className="min-h-12 rounded-md border border-slate-200 bg-white px-3 text-sm font-semibold text-slate-800 outline-none transition focus:border-sky-500 focus:ring-4 focus:ring-sky-100"
                    >
                      {goodsTypes.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>
              </div>

              <button
                type="submit"
                className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-md bg-sky-600 px-5 py-3 text-base font-black text-white shadow-lg shadow-sky-600/20 transition hover:bg-sky-700"
              >
                <Search className="size-5" aria-hidden />
                ค้นหาเที่ยวเปล่า
              </button>
            </form>
          </div>

          <div>
            <RouteMap search={lastSearch} selectedTrip={matches[0]} />

            <div className="mt-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
              <div>
                <h3 className="text-xl font-black text-slate-950">Matching Results</h3>
                <p className="text-sm text-slate-500">
                  พบ {matches.length} ตัวเลือกสำหรับ {lastSearch.origin} ไป {lastSearch.destination}
                </p>
              </div>
              <span className="inline-flex w-fit rounded-md bg-emerald-50 px-3 py-2 text-sm font-black text-emerald-700">
                ราคาเที่ยวเปล่าถูกลง 20–45%
              </span>
            </div>

            <div className="mt-4 grid gap-4">
              {matches.map((match) => (
                <MatchingResultCard key={match.id} match={match} onBook={() => setSelectedTrip(match)} />
              ))}
            </div>
          </div>
        </div>
      </div>

      <BookingModal trip={selectedTrip} onClose={() => setSelectedTrip(null)} />
    </section>
  );
}
