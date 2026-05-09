"use client";

import { monthlyCo2Data, monthlySavingData, utilizationByRegion } from "@/data/mockData";
import { formatNumber, formatThaiBaht, getDashboardTotals } from "@/lib/calculations";
import { Activity, BadgePercent, CircleDollarSign, Leaf, PackageSearch, Truck } from "lucide-react";
import { useEffect, useState } from "react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const totals = getDashboardTotals();

const summaryCards = [
  {
    label: "จำนวนรถเที่ยวเปล่าที่พร้อมใช้งานวันนี้",
    value: totals.availableTripsToday,
    suffix: "คัน",
    icon: Truck,
    tone: "sky",
  },
  {
    label: "จำนวนงานขนส่งที่รอจับคู่",
    value: totals.pendingRequests,
    suffix: "งาน",
    icon: PackageSearch,
    tone: "amber",
  },
  {
    label: "เงินที่ประหยัดได้รวม",
    value: formatThaiBaht(totals.totalSaving),
    suffix: "",
    icon: CircleDollarSign,
    tone: "emerald",
  },
  {
    label: "คาร์บอนที่ลดได้รวม",
    value: formatNumber(totals.totalCo2ReducedKg / 1000, 2),
    suffix: "ตัน CO2",
    icon: Leaf,
    tone: "teal",
  },
  {
    label: "อัตราการใช้รถเที่ยวเปล่า",
    value: totals.utilizationRate,
    suffix: "%",
    icon: BadgePercent,
    tone: "indigo",
  },
];

const toneClasses: Record<string, string> = {
  sky: "bg-sky-50 text-sky-700 border-sky-100",
  amber: "bg-amber-50 text-amber-700 border-amber-100",
  emerald: "bg-emerald-50 text-emerald-700 border-emerald-100",
  teal: "bg-teal-50 text-teal-700 border-teal-100",
  indigo: "bg-indigo-50 text-indigo-700 border-indigo-100",
};

export function Dashboard() {
  const [chartsReady, setChartsReady] = useState(false);

  useEffect(() => {
    setChartsReady(true);
  }, []);

  return (
    <section id="dashboard" className="bg-[#f6fbff] px-4 py-14 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.22em] text-sky-700">Cost Saving Dashboard</p>
            <h2 className="mt-3 text-3xl font-black text-slate-950 sm:text-4xl">ภาพรวมเที่ยวเปล่าในเครือข่ายนิคม กนอ.</h2>
            <p className="mt-3 max-w-3xl text-base leading-7 text-slate-600">
              สรุปผลจาก mock matched trips เพื่อให้เห็นผลกระทบด้านต้นทุนและคาร์บอนในระดับที่ผู้บริหารอ่านได้ทันที
            </p>
          </div>
          <div className="inline-flex items-center gap-2 rounded-md border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-bold text-emerald-800">
            <Activity className="size-4" aria-hidden />
            Live demo data: 9 พ.ค. 2569
          </div>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {summaryCards.map((card) => (
            <div key={card.label} className="rounded-md border border-slate-200 bg-white p-5 shadow-sm">
              <div className={`inline-flex size-11 items-center justify-center rounded-md border ${toneClasses[card.tone]}`}>
                <card.icon className="size-5" aria-hidden />
              </div>
              <p className="mt-4 min-h-10 text-sm font-bold leading-5 text-slate-500">{card.label}</p>
              <div className="mt-2 flex items-end gap-2">
                <span className="text-3xl font-black text-slate-950">{card.value}</span>
                {card.suffix ? <span className="pb-1 text-sm font-black text-slate-500">{card.suffix}</span> : null}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-3">
          <div className="rounded-md border border-slate-200 bg-white p-5 shadow-sm lg:col-span-1">
            <div className="mb-4">
              <h3 className="text-lg font-black text-slate-950">Monthly cost saving</h3>
              <p className="text-sm text-slate-500">เงินที่โรงงานประหยัดได้จากราคาเที่ยวเปล่า</p>
            </div>
            <div className="h-72">
              {chartsReady ? (
                <ResponsiveContainer width="100%" height="100%" minWidth={0} initialDimension={{ width: 520, height: 288 }}>
                  <AreaChart data={monthlySavingData} margin={{ left: -18, right: 8 }}>
                    <defs>
                      <linearGradient id="savingFill" x1="0" x2="0" y1="0" y2="1">
                        <stop offset="5%" stopColor="#0284c7" stopOpacity={0.34} />
                        <stop offset="95%" stopColor="#0284c7" stopOpacity={0.03} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke="#64748b" />
                    <YAxis tick={{ fontSize: 12 }} stroke="#64748b" tickFormatter={(value) => `${Number(value) / 1000}k`} />
                    <Tooltip formatter={(value) => formatThaiBaht(Number(value))} labelFormatter={(label) => `เดือน ${label}`} />
                    <Area type="monotone" dataKey="saving" stroke="#0284c7" fill="url(#savingFill)" strokeWidth={3} />
                  </AreaChart>
                </ResponsiveContainer>
              ) : (
                <ChartPlaceholder />
              )}
            </div>
          </div>

          <div className="rounded-md border border-slate-200 bg-white p-5 shadow-sm lg:col-span-1">
            <div className="mb-4">
              <h3 className="text-lg font-black text-slate-950">Monthly CO2 reduction</h3>
              <p className="text-sm text-slate-500">คาร์บอนที่ลดได้จากการหลีกเลี่ยงรถซ้ำซ้อน</p>
            </div>
            <div className="h-72">
              {chartsReady ? (
                <ResponsiveContainer width="100%" height="100%" minWidth={0} initialDimension={{ width: 520, height: 288 }}>
                  <LineChart data={monthlyCo2Data} margin={{ left: -18, right: 8 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke="#64748b" />
                    <YAxis tick={{ fontSize: 12 }} stroke="#64748b" />
                    <Tooltip formatter={(value) => `${formatNumber(Number(value), 1)} ตัน CO2`} />
                    <Line type="monotone" dataKey="co2" stroke="#059669" strokeWidth={3} dot={{ r: 4, fill: "#059669" }} />
                  </LineChart>
                </ResponsiveContainer>
              ) : (
                <ChartPlaceholder />
              )}
            </div>
          </div>

          <div className="rounded-md border border-slate-200 bg-white p-5 shadow-sm lg:col-span-1">
            <div className="mb-4">
              <h3 className="text-lg font-black text-slate-950">Utilization rate by region</h3>
              <p className="text-sm text-slate-500">อัตราการใช้รถเที่ยวเปล่าแยกตามภูมิภาค</p>
            </div>
            <div className="h-72">
              {chartsReady ? (
                <ResponsiveContainer width="100%" height="100%" minWidth={0} initialDimension={{ width: 520, height: 288 }}>
                  <BarChart data={utilizationByRegion} layout="vertical" margin={{ left: 28, right: 16 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" horizontal={false} />
                    <XAxis type="number" domain={[0, 100]} tick={{ fontSize: 12 }} stroke="#64748b" />
                    <YAxis type="category" dataKey="region" tick={{ fontSize: 12 }} stroke="#64748b" width={78} />
                    <Tooltip formatter={(value) => `${value}%`} />
                    <Bar dataKey="utilization" fill="#0d9488" radius={[0, 6, 6, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              ) : (
                <ChartPlaceholder />
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ChartPlaceholder() {
  return (
    <div className="flex h-full items-center justify-center rounded-md bg-slate-50 text-sm font-bold text-slate-400">
      กำลังเตรียมกราฟ
    </div>
  );
}
