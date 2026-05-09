"use client";

import { formatNumber, formatThaiBaht } from "@/lib/calculations";
import type { TripMatch } from "@/types/logistics";
import { CheckCircle2, Factory, Leaf, Phone, Route, X } from "lucide-react";
import { useState } from "react";

type Props = {
  trip: TripMatch | null;
  onClose: () => void;
};

export function BookingModal({ trip, onClose }: Props) {
  const [factoryName, setFactoryName] = useState("");
  const [phone, setPhone] = useState("");
  const [note, setNote] = useState("");
  const [confirmed, setConfirmed] = useState(false);

  if (!trip) return null;

  function closeModal() {
    setConfirmed(false);
    setFactoryName("");
    setPhone("");
    setNote("");
    onClose();
  }

  function confirmBooking() {
    setConfirmed(true);
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 px-4 py-6 backdrop-blur-sm">
      <div className="max-h-[92vh] w-full max-w-2xl overflow-auto rounded-lg bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.2em] text-sky-700">Booking Flow</p>
            <h3 className="text-xl font-black text-slate-950">จองเที่ยวเปล่านี้</h3>
          </div>
          <button
            type="button"
            onClick={closeModal}
            className="inline-flex size-10 items-center justify-center rounded-md border border-slate-200 text-slate-500 transition hover:bg-slate-50 hover:text-slate-900"
            aria-label="ปิด"
          >
            <X className="size-5" aria-hidden />
          </button>
        </div>

        {confirmed ? (
          <div className="p-6 text-center">
            <div className="mx-auto flex size-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
              <CheckCircle2 className="size-9" aria-hidden />
            </div>
            <h4 className="mt-4 text-2xl font-black text-slate-950">จองเที่ยวเปล่าสำเร็จ</h4>
            <p className="mx-auto mt-3 max-w-md text-base leading-7 text-slate-600">
              จองเที่ยวเปล่าสำเร็จ ช่วยลดต้นทุนและลดคาร์บอนจากการขนส่งแล้ว
            </p>
            <button
              type="button"
              onClick={closeModal}
              className="mt-6 rounded-md bg-sky-600 px-5 py-3 text-sm font-black text-white transition hover:bg-sky-700"
            >
              กลับไปดูรายการ
            </button>
          </div>
        ) : (
          <div className="p-5">
            <div className="grid gap-3 rounded-md border border-sky-100 bg-sky-50 p-4 sm:grid-cols-2">
              <Info icon={Route} label="รายละเอียดเส้นทาง" value={`${trip.origin} → ${trip.destination}`} />
              <Info icon={Factory} label="บริษัทขนส่ง" value={trip.company} />
              <Info icon={Leaf} label="CO2 ที่ลดได้" value={`${formatNumber(trip.co2ReducedKg, 1)} kgCO2`} />
              <Info icon={Phone} label="เวลาว่างรับงาน" value={`${trip.availableDate} ${trip.availableTime}`} />
            </div>

            <div className="mt-4 grid gap-3 rounded-md border border-emerald-100 bg-emerald-50 p-4 sm:grid-cols-3">
              <Price label="ราคาเที่ยวเปล่า" value={formatThaiBaht(trip.emptyTripPrice)} />
              <Price label="ประหยัดได้" value={formatThaiBaht(trip.savingAmount)} />
              <Price label="ถูกลง" value={`${formatNumber(trip.savingPercent, 1)}%`} />
            </div>

            <div className="mt-5 grid gap-4">
              <label className="grid gap-2">
                <span className="text-sm font-bold text-slate-700">ชื่อโรงงาน</span>
                <input
                  value={factoryName}
                  onChange={(event) => setFactoryName(event.target.value)}
                  placeholder="เช่น บริษัท อีวี พาร์ทส์ บางปู จำกัด"
                  className="min-h-12 rounded-md border border-slate-200 px-3 text-sm outline-none transition focus:border-sky-500 focus:ring-4 focus:ring-sky-100"
                />
              </label>
              <label className="grid gap-2">
                <span className="text-sm font-bold text-slate-700">เบอร์โทร</span>
                <input
                  value={phone}
                  onChange={(event) => setPhone(event.target.value)}
                  placeholder="02-xxx-xxxx"
                  className="min-h-12 rounded-md border border-slate-200 px-3 text-sm outline-none transition focus:border-sky-500 focus:ring-4 focus:ring-sky-100"
                />
              </label>
              <label className="grid gap-2">
                <span className="text-sm font-bold text-slate-700">หมายเหตุสินค้า</span>
                <textarea
                  value={note}
                  onChange={(event) => setNote(event.target.value)}
                  placeholder="รายละเอียดสินค้า เวลาเข้ารับ หรือข้อกำหนดพิเศษ"
                  className="min-h-24 rounded-md border border-slate-200 px-3 py-3 text-sm outline-none transition focus:border-sky-500 focus:ring-4 focus:ring-sky-100"
                />
              </label>
            </div>

            <div className="mt-5 rounded-md border border-amber-200 bg-amber-50 p-3 text-sm font-semibold leading-6 text-amber-900">
              ตัวเลขคาร์บอนในระบบนี้เป็นการประมาณเบื้องต้นเพื่อใช้ประกอบการตัดสินใจ ไม่ใช่การรับรองคาร์บอนเครดิตหรือรายงานตามมาตรฐาน ISO 14064-1
            </div>

            <button
              type="button"
              onClick={confirmBooking}
              className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-md bg-emerald-600 px-5 py-3 text-base font-black text-white shadow-lg shadow-emerald-600/20 transition hover:bg-emerald-700"
            >
              <CheckCircle2 className="size-5" aria-hidden />
              ยืนยันการจอง
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

function Info({ icon: Icon, label, value }: { icon: typeof Route; label: string; value: string }) {
  return (
    <div className="flex gap-3">
      <Icon className="mt-0.5 size-5 shrink-0 text-sky-700" aria-hidden />
      <div>
        <p className="text-xs font-black text-sky-700">{label}</p>
        <p className="mt-1 text-sm font-bold text-slate-950">{value}</p>
      </div>
    </div>
  );
}

function Price({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-xs font-black text-emerald-700">{label}</p>
      <p className="mt-1 text-xl font-black text-slate-950">{value}</p>
    </div>
  );
}
