"use client";

import { emissionFactors, formatNumber, formatThaiBaht } from "@/lib/calculations";
import { Calculator, Leaf, Percent, Route, Truck } from "lucide-react";
import { useMemo, useState } from "react";

export function ImpactSimulator() {
  const [tripsPerMonth, setTripsPerMonth] = useState(420);
  const [emptyTripShare, setEmptyTripShare] = useState(35);
  const [averageDistance, setAverageDistance] = useState(120);
  const [averageDiscount, setAverageDiscount] = useState(32);

  const impact = useMemo(() => {
    const matchedTrips = tripsPerMonth * (emptyTripShare / 100);
    const assumedNormalPricePerKm = 95;
    const normalSpend = matchedTrips * averageDistance * assumedNormalPricePerKm;
    const monthlySaving = normalSpend * (averageDiscount / 100);
    const monthlyCo2Kg = matchedTrips * averageDistance * emissionFactors["รถ 10 ล้อ"];

    return {
      monthlySaving,
      yearlySaving: monthlySaving * 12,
      monthlyCo2Kg,
      yearlyCo2Kg: monthlyCo2Kg * 12,
      matchedTrips,
    };
  }, [averageDiscount, averageDistance, emptyTripShare, tripsPerMonth]);

  return (
    <section id="simulator" className="bg-white px-4 py-14 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.22em] text-sky-700">KPI Impact Simulator</p>
            <h2 className="mt-3 text-3xl font-black text-slate-950 sm:text-4xl">จำลองผลประหยัดต่อเดือนและต่อปี</h2>
            <p className="mt-3 text-base leading-7 text-slate-600">
              ใช้สำหรับ workshop กับนิคม โรงงาน หรือ logistics operator เพื่อประเมินขนาดผลกระทบก่อนทำ POC จริง
            </p>
            <div className="mt-5 rounded-md border border-amber-200 bg-amber-50 p-4 text-sm font-semibold leading-6 text-amber-900">
              ตัวเลขคาร์บอนในระบบนี้เป็นการประมาณเบื้องต้นเพื่อใช้ประกอบการตัดสินใจ ไม่ใช่การรับรองคาร์บอนเครดิตหรือรายงานตามมาตรฐาน ISO 14064-1
            </div>
          </div>

          <div className="rounded-lg border border-slate-200 bg-[#f8fbff] p-5 shadow-sm">
            <div className="grid gap-5 lg:grid-cols-[0.9fr_1.1fr]">
              <div className="grid gap-5">
                <Slider
                  icon={Truck}
                  label="จำนวนเที่ยวขนส่งต่อเดือน"
                  value={tripsPerMonth}
                  min={50}
                  max={1200}
                  step={10}
                  suffix="เที่ยว"
                  onChange={setTripsPerMonth}
                />
                <Slider
                  icon={Percent}
                  label="สัดส่วนที่ใช้เที่ยวเปล่าได้"
                  value={emptyTripShare}
                  min={5}
                  max={80}
                  step={1}
                  suffix="%"
                  onChange={setEmptyTripShare}
                />
                <Slider
                  icon={Route}
                  label="ระยะทางเฉลี่ยต่อเที่ยว"
                  value={averageDistance}
                  min={15}
                  max={700}
                  step={5}
                  suffix="กม."
                  onChange={setAverageDistance}
                />
                <Slider
                  icon={Calculator}
                  label="ส่วนลดเฉลี่ยจากราคาเต็ม"
                  value={averageDiscount}
                  min={20}
                  max={45}
                  step={1}
                  suffix="%"
                  onChange={setAverageDiscount}
                />
              </div>

              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
                <ResultCard label="เที่ยวที่จับคู่ได้ต่อเดือน" value={`${formatNumber(impact.matchedTrips)} เที่ยว`} tone="sky" />
                <ResultCard label="เงินที่ประหยัดได้ต่อเดือน" value={formatThaiBaht(impact.monthlySaving)} tone="emerald" />
                <ResultCard label="เงินที่ประหยัดได้ต่อปี" value={formatThaiBaht(impact.yearlySaving)} tone="emerald" />
                <ResultCard label="CO2 ที่ลดได้ต่อเดือน" value={`${formatNumber(impact.monthlyCo2Kg / 1000, 2)} ตัน`} tone="teal" />
                <ResultCard label="CO2 ที่ลดได้ต่อปี" value={`${formatNumber(impact.yearlyCo2Kg / 1000, 2)} ตัน`} tone="teal" icon={Leaf} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Slider({
  icon: Icon,
  label,
  value,
  min,
  max,
  step,
  suffix,
  onChange,
}: {
  icon: typeof Truck;
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  suffix: string;
  onChange: (value: number) => void;
}) {
  return (
    <label className="grid gap-3 rounded-md border border-slate-200 bg-white p-4">
      <span className="flex items-center justify-between gap-3">
        <span className="flex items-center gap-2 text-sm font-black text-slate-700">
          <Icon className="size-4 text-sky-600" aria-hidden />
          {label}
        </span>
        <span className="rounded-md bg-slate-100 px-2.5 py-1 text-sm font-black text-slate-950">
          {formatNumber(value)} {suffix}
        </span>
      </span>
      <input
        type="range"
        value={value}
        min={min}
        max={max}
        step={step}
        onChange={(event) => onChange(Number(event.target.value))}
        className="w-full accent-sky-600"
      />
    </label>
  );
}

function ResultCard({
  label,
  value,
  tone,
  icon: Icon,
}: {
  label: string;
  value: string;
  tone: "sky" | "emerald" | "teal";
  icon?: typeof Leaf;
}) {
  const classes = {
    sky: "border-sky-100 bg-sky-50 text-sky-700",
    emerald: "border-emerald-100 bg-emerald-50 text-emerald-700",
    teal: "border-teal-100 bg-teal-50 text-teal-700",
  };

  return (
    <div className={`rounded-md border p-4 ${classes[tone]}`}>
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm font-black">{label}</p>
        {Icon ? <Icon className="size-5" aria-hidden /> : null}
      </div>
      <p className="mt-2 text-2xl font-black text-slate-950">{value}</p>
    </div>
  );
}
