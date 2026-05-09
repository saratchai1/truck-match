import { Building2, Factory, Leaf, Route, Truck } from "lucide-react";

const benefits = [
  {
    icon: Factory,
    title: "โรงงานผู้ใช้บริการ",
    points: ["ค่าขนส่งถูกลง", "ได้รถเร็วขึ้น", "ลดต้นทุนโลจิสติกส์"],
  },
  {
    icon: Truck,
    title: "ผู้ประกอบการขนส่ง",
    points: ["เพิ่มรายได้จากเที่ยวกลับที่เดิมว่างเปล่า", "เพิ่ม utilization ของรถ", "เห็น demand ในเครือข่ายนิคม"],
  },
  {
    icon: Building2,
    title: "นิคมอุตสาหกรรม / กนอ.",
    points: ["ลดรถเที่ยวเปล่า", "ลดการปล่อยคาร์บอน", "เพิ่มประสิทธิภาพโลจิสติกส์ในพื้นที่"],
  },
  {
    icon: Leaf,
    title: "สิ่งแวดล้อม",
    points: ["ลด CO2", "ลดการใช้พลังงานซ้ำซ้อน", "ลดปัญหาจราจรบางส่วน"],
  },
];

export function BenefitsSection() {
  return (
    <section className="bg-[#f6fbff] px-4 py-14 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.22em] text-emerald-700">Benefits</p>
            <h2 className="mt-3 text-3xl font-black text-slate-950 sm:text-4xl">คุณค่าที่แต่ละฝ่ายเห็นได้ชัด</h2>
          </div>
          <div className="inline-flex w-fit items-center gap-2 rounded-md border border-sky-200 bg-white px-4 py-3 text-sm font-black text-sky-700 shadow-sm">
            <Route className="size-4" aria-hidden />
            Factory-to-Port Route Matching
          </div>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {benefits.map((benefit) => (
            <article key={benefit.title} className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
              <span className="flex size-12 items-center justify-center rounded-md bg-sky-100 text-sky-700">
                <benefit.icon className="size-6" aria-hidden />
              </span>
              <h3 className="mt-4 text-xl font-black text-slate-950">{benefit.title}</h3>
              <div className="mt-4 grid gap-2">
                {benefit.points.map((point) => (
                  <div key={point} className="rounded-md bg-slate-50 px-3 py-2 text-sm font-bold text-slate-700">
                    {point}
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
