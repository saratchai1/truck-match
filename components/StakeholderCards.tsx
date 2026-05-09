import { BadgeCheck, Building2, Factory, Leaf, Truck } from "lucide-react";

const stakeholders = [
  {
    icon: Factory,
    title: "Factory",
    value: "ลดต้นทุนต่อเที่ยว",
    detail: "เห็นราคาเปรียบเทียบก่อนจอง พร้อมเวลารับงานที่แน่นอน",
  },
  {
    icon: Truck,
    title: "Transport Operator",
    value: "เพิ่มรายได้จากเที่ยวกลับ",
    detail: "เปลี่ยนรถว่างให้เป็นงานรับสินค้าในเส้นทางที่กำลังวิ่งอยู่แล้ว",
  },
  {
    icon: Building2,
    title: "IEAT / Industrial Estate",
    value: "เพิ่มประสิทธิภาพเครือข่ายนิคม",
    detail: "เห็น route pool และ utilization rate แยกตามพื้นที่",
  },
  {
    icon: Leaf,
    title: "ESG / Sustainability Team",
    value: "มี Carbon Saving Estimator",
    detail: "ใช้ตัวเลขเบื้องต้นประกอบการตัดสินใจและตั้งเป้า POC",
  },
];

export function StakeholderCards() {
  return (
    <section className="bg-white px-4 py-14 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <p className="text-sm font-black uppercase tracking-[0.22em] text-sky-700">Stakeholder Value</p>
          <h2 className="mt-3 text-3xl font-black text-slate-950 sm:text-4xl">Positioning สำหรับ government และ enterprise</h2>
        </div>
        <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {stakeholders.map((item) => (
            <article key={item.title} className="rounded-lg border border-slate-200 bg-[#f8fbff] p-6 shadow-sm">
              <div className="flex items-center justify-between gap-4">
                <span className="flex size-12 items-center justify-center rounded-md bg-white text-sky-700 shadow-sm">
                  <item.icon className="size-6" aria-hidden />
                </span>
                <BadgeCheck className="size-5 text-emerald-600" aria-hidden />
              </div>
              <p className="mt-5 text-sm font-black uppercase tracking-[0.18em] text-slate-500">{item.title}</p>
              <h3 className="mt-2 text-xl font-black text-slate-950">{item.value}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-600">{item.detail}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
