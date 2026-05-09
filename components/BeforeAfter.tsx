import { ArrowRight, CircleDollarSign, Factory, Leaf, Repeat2, Truck } from "lucide-react";

const beforeItems = [
  "โรงงานจ้างรถเต็มราคา",
  "รถอีกคันวิ่งกลับเที่ยวเปล่า",
  "เกิดต้นทุนซ้ำซ้อนและคาร์บอนสูง",
];

const afterItems = [
  "โรงงานจองรถเที่ยวเปล่าที่ผ่านเส้นทางเดียวกัน",
  "ผู้ขนส่งมีรายได้เพิ่ม",
  "โรงงานได้ราคาถูกลง",
  "ลด CO2 จากการใช้รถซ้ำซ้อน",
];

export function BeforeAfter() {
  return (
    <section className="bg-[#eef8f5] px-4 py-14 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <p className="text-sm font-black uppercase tracking-[0.22em] text-teal-700">Before vs After</p>
          <h2 className="mt-3 text-3xl font-black text-slate-950 sm:text-4xl">เปลี่ยนเที่ยวกลับว่างเปล่าให้เป็นมูลค่าทางธุรกิจ</h2>
        </div>

        <div className="mt-8 grid gap-5 lg:grid-cols-[1fr_auto_1fr] lg:items-stretch">
          <FlowPanel
            title="Before"
            subtitle="รูปแบบเดิม"
            icon={Truck}
            items={beforeItems}
            tone="slate"
            metricLabel="ต้นทุนซ้ำซ้อน"
            metricValue="100%"
          />
          <div className="flex items-center justify-center">
            <span className="flex size-14 items-center justify-center rounded-full bg-white text-sky-700 shadow-sm">
              <ArrowRight className="size-7" aria-hidden />
            </span>
          </div>
          <FlowPanel
            title="After"
            subtitle="เมื่อใช้ EmptyTrip Match"
            icon={Repeat2}
            items={afterItems}
            tone="emerald"
            metricLabel="ประหยัดค่าขนส่ง"
            metricValue="20–45%"
          />
        </div>

        <div className="mt-5 grid gap-4 sm:grid-cols-3">
          <Impact icon={CircleDollarSign} label="เงินไหลกลับสู่ระบบ" value="ขนส่งได้รายได้เพิ่มจากเที่ยวกลับ" />
          <Impact icon={Factory} label="โรงงานได้รถเร็วขึ้น" value="ใช้ supply ที่วิ่งผ่านเครือข่ายนิคม" />
          <Impact icon={Leaf} label="ESG เห็นตัวเลข" value="แสดงผล CO2 reduction ทุก booking" />
        </div>
      </div>
    </section>
  );
}

function FlowPanel({
  title,
  subtitle,
  icon: Icon,
  items,
  tone,
  metricLabel,
  metricValue,
}: {
  title: string;
  subtitle: string;
  icon: typeof Truck;
  items: string[];
  tone: "slate" | "emerald";
  metricLabel: string;
  metricValue: string;
}) {
  const isEmerald = tone === "emerald";

  return (
    <div className={`rounded-lg border p-6 shadow-sm ${isEmerald ? "border-emerald-200 bg-white" : "border-slate-200 bg-white"}`}>
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className={`text-sm font-black uppercase tracking-[0.2em] ${isEmerald ? "text-emerald-700" : "text-slate-500"}`}>{title}</p>
          <h3 className="mt-2 text-2xl font-black text-slate-950">{subtitle}</h3>
        </div>
        <span className={`flex size-12 shrink-0 items-center justify-center rounded-md ${isEmerald ? "bg-emerald-100 text-emerald-700" : "bg-slate-100 text-slate-700"}`}>
          <Icon className="size-6" aria-hidden />
        </span>
      </div>
      <div className="mt-6 grid gap-3">
        {items.map((item) => (
          <div key={item} className="rounded-md border border-slate-100 bg-slate-50 px-4 py-3 text-sm font-bold text-slate-700">
            {item}
          </div>
        ))}
      </div>
      <div className={`mt-6 rounded-md p-4 ${isEmerald ? "bg-emerald-50" : "bg-slate-50"}`}>
        <p className={`text-xs font-black ${isEmerald ? "text-emerald-700" : "text-slate-500"}`}>{metricLabel}</p>
        <p className="mt-1 text-3xl font-black text-slate-950">{metricValue}</p>
      </div>
    </div>
  );
}

function Impact({ icon: Icon, label, value }: { icon: typeof Leaf; label: string; value: string }) {
  return (
    <div className="rounded-md border border-teal-100 bg-white p-5 shadow-sm">
      <Icon className="size-6 text-teal-700" aria-hidden />
      <p className="mt-3 text-base font-black text-slate-950">{label}</p>
      <p className="mt-1 text-sm leading-6 text-slate-600">{value}</p>
    </div>
  );
}
