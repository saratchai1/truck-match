import { emptyTrips, shipmentRequests, successfulMatches } from "@/data/mockData";
import { formatNumber, formatThaiBaht } from "@/lib/calculations";
import { ClipboardList, Database, Leaf, Table2 } from "lucide-react";

export function AdminDataDemo() {
  return (
    <section id="admin" className="bg-slate-950 px-4 py-14 text-white sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.22em] text-emerald-300">Admin / Data Demo Page</p>
            <h2 className="mt-3 text-3xl font-black sm:text-4xl">ตารางข้อมูลสำหรับ demo การบริหารระบบ</h2>
            <p className="mt-3 max-w-3xl text-base leading-7 text-slate-300">
              Mock data สำหรับอธิบายว่า platform สามารถจัดการ supply, demand, matching และรายงานผลกระทบได้ในระบบเดียว
            </p>
          </div>
          <span className="inline-flex w-fit items-center gap-2 rounded-md bg-white/10 px-4 py-3 text-sm font-black text-white">
            <Database className="size-4 text-emerald-300" aria-hidden />
            No backend required
          </span>
        </div>

        <div className="mt-8 grid gap-6">
          <DataPanel
            icon={Table2}
            title="รายการรถเที่ยวเปล่า"
            headers={["รหัส", "เส้นทาง", "บริษัท", "รถ", "เวลา", "ราคาเที่ยวเปล่า"]}
            rows={emptyTrips.slice(0, 6).map((trip) => [
              trip.id,
              `${trip.origin} → ${trip.destination}`,
              trip.company,
              trip.truckType,
              `${trip.availableDate} ${trip.availableTime}`,
              formatThaiBaht(trip.emptyTripPrice),
            ])}
          />
          <DataPanel
            icon={ClipboardList}
            title="รายการคำขอขนส่งจากโรงงาน"
            headers={["รหัส", "โรงงาน", "เส้นทาง", "รถ", "น้ำหนัก", "สถานะ"]}
            rows={shipmentRequests.map((request) => [
              request.id,
              request.factoryName,
              `${request.origin} → ${request.destination}`,
              request.truckType,
              `${request.weightTon} ตัน`,
              request.status,
            ])}
          />
          <DataPanel
            icon={Leaf}
            title="รายการจับคู่สำเร็จและรายงานการประหยัดต้นทุน/คาร์บอน"
            headers={["รหัส", "Trip", "Request", "ประหยัด", "CO2 ลดได้", "สถานะ"]}
            rows={successfulMatches.map((match) => [
              match.id,
              match.tripId,
              match.requestId,
              formatThaiBaht(match.savingAmount),
              `${formatNumber(match.co2ReducedKg, 1)} kgCO2`,
              match.status,
            ])}
          />
        </div>
      </div>
    </section>
  );
}

function DataPanel({
  icon: Icon,
  title,
  headers,
  rows,
}: {
  icon: typeof Table2;
  title: string;
  headers: string[];
  rows: string[][];
}) {
  return (
    <article className="rounded-lg border border-white/10 bg-white/[0.06] p-5 shadow-sm">
      <div className="mb-4 flex items-center gap-3">
        <span className="flex size-10 items-center justify-center rounded-md bg-emerald-400/15 text-emerald-300">
          <Icon className="size-5" aria-hidden />
        </span>
        <h3 className="text-xl font-black">{title}</h3>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[820px] border-collapse text-left text-sm">
          <thead>
            <tr className="border-y border-white/10 text-xs uppercase tracking-[0.12em] text-slate-400">
              {headers.map((header) => (
                <th key={header} className="px-3 py-3 font-black">
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.join("-")} className="border-b border-white/10 text-slate-200">
                {row.map((cell, index) => (
                  <td key={`${cell}-${index}`} className="px-3 py-3 align-top font-semibold">
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </article>
  );
}
