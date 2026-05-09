import {
  BadgeCheck,
  Building2,
  ChartNoAxesCombined,
  CircleDollarSign,
  Factory,
  Leaf,
  Network,
  Ship,
  Truck,
} from "lucide-react";

const navItems = [
  { href: "#dashboard", label: "Dashboard" },
  { href: "#matching", label: "Matching" },
  { href: "#simulator", label: "Simulator" },
  { href: "#admin", label: "Admin Demo" },
];

const heroKpis = [
  { label: "เที่ยวเปล่าพร้อมใช้", value: "13", suffix: "คันวันนี้", icon: Truck },
  { label: "ส่วนลดเฉลี่ย", value: "34", suffix: "%", icon: CircleDollarSign },
  { label: "CO2 ลดได้", value: "28", suffix: "ตัน/เดือน", icon: Leaf },
];

const featureNames = [
  "Smart Empty Trip Matching",
  "Carbon Saving Estimator",
  "IEAT Industrial Estate Network",
  "Verified Transport Partner",
];

export function HeroSection() {
  return (
    <section className="relative isolate overflow-hidden bg-white">
      <div className="absolute inset-0 logistics-grid opacity-80" />
      <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-white to-transparent" />

      <nav className="relative z-20 mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <a href="#" className="flex min-w-0 items-center gap-3">
          <span className="flex size-11 shrink-0 items-center justify-center rounded-md bg-sky-600 text-white shadow-sm">
            <Truck className="size-6" aria-hidden />
          </span>
          <span className="min-w-0">
            <span className="block text-base font-bold text-slate-950 sm:text-lg">EmptyTrip Match กนอ.</span>
            <span className="block text-xs font-medium text-slate-500">Shared logistics pool for IEAT estates</span>
          </span>
        </a>
        <div className="hidden items-center gap-2 lg:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-md px-3 py-2 text-sm font-semibold text-slate-600 transition hover:bg-sky-50 hover:text-sky-700"
            >
              {item.label}
            </a>
          ))}
        </div>
        <a
          href="#matching"
          className="hidden rounded-md bg-slate-950 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-800 sm:inline-flex"
        >
          ค้นหาเที่ยวเปล่า
        </a>
      </nav>

      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-10 px-4 pb-12 pt-8 sm:px-6 lg:grid-cols-[0.98fr_1.02fr] lg:px-8 lg:pb-16 lg:pt-12">
        <div>
          <div className="mb-5 inline-flex items-center gap-2 rounded-md border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm font-semibold text-emerald-800">
            <BadgeCheck className="size-4" aria-hidden />
            Pitch-ready demo สำหรับ กนอ. โรงงาน และผู้ประกอบการขนส่ง
          </div>
          <h1 className="max-w-4xl text-3xl font-black leading-tight text-slate-950 [overflow-wrap:anywhere] sm:text-5xl lg:text-6xl">
            จับคู่รถเที่ยวเปล่า ลดค่าขนส่งโรงงานในนิคม กนอ. พร้อมลดคาร์บอนจากโลจิสติกส์
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600">
            เปลี่ยนเที่ยวกลับที่ว่างเปล่า ให้กลายเป็นโอกาสลดต้นทุนและลดการปล่อยก๊าซเรือนกระจก
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <a
              href="#matching"
              className="inline-flex items-center justify-center gap-2 rounded-md bg-sky-600 px-5 py-3 text-base font-bold text-white shadow-lg shadow-sky-600/20 transition hover:bg-sky-700"
            >
              <Network className="size-5" aria-hidden />
              เริ่ม Smart Matching
            </a>
            <a
              href="#dashboard"
              className="inline-flex items-center justify-center gap-2 rounded-md border border-slate-200 bg-white px-5 py-3 text-base font-bold text-slate-800 shadow-sm transition hover:border-sky-200 hover:bg-sky-50"
            >
              <ChartNoAxesCombined className="size-5" aria-hidden />
              ดู Cost Saving Dashboard
            </a>
          </div>
          <div className="mt-8 grid gap-3 sm:grid-cols-3">
            {heroKpis.map((item) => (
              <div key={item.label} className="rounded-md border border-slate-200 bg-white/90 p-4 shadow-sm backdrop-blur">
                <div className="flex items-center gap-2 text-sm font-semibold text-slate-500">
                  <item.icon className="size-4 text-sky-600" aria-hidden />
                  {item.label}
                </div>
                <div className="mt-2 flex items-end gap-2">
                  <span className="text-3xl font-black text-slate-950">{item.value}</span>
                  <span className="pb-1 text-sm font-bold text-emerald-700">{item.suffix}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="relative min-h-[520px] overflow-hidden rounded-lg border border-sky-100 bg-[#eff9ff]/90 p-5 shadow-2xl shadow-sky-900/10 backdrop-blur">
          <div className="absolute inset-x-6 top-8 h-0.5 route-dash" />
          <div className="absolute inset-y-12 left-14 w-0.5 bg-emerald-200" />
          <div className="absolute inset-y-16 right-20 w-0.5 bg-sky-200" />

          <div className="relative z-10 grid grid-cols-2 gap-4">
            <div className="rounded-md bg-white p-4 shadow-sm">
              <div className="flex items-center gap-3">
                <span className="flex size-11 items-center justify-center rounded-md bg-sky-100 text-sky-700">
                  <Factory className="size-6" aria-hidden />
                </span>
                <div>
                  <p className="text-sm font-bold text-slate-950">นิคมบางปู</p>
                  <p className="text-xs text-slate-500">Factory origin</p>
                </div>
              </div>
            </div>
            <div className="rounded-md bg-white p-4 shadow-sm">
              <div className="flex items-center gap-3">
                <span className="flex size-11 items-center justify-center rounded-md bg-emerald-100 text-emerald-700">
                  <Ship className="size-6" aria-hidden />
                </span>
                <div>
                  <p className="text-sm font-bold text-slate-950">ท่าเรือแหลมฉบัง</p>
                  <p className="text-xs text-slate-500">Export destination</p>
                </div>
              </div>
            </div>
          </div>

          <div className="hero-truck absolute left-8 top-[132px] z-20 flex items-center gap-2 rounded-md bg-slate-950 px-4 py-3 text-white shadow-xl shadow-slate-900/25">
            <Truck className="size-6 text-emerald-300" aria-hidden />
            <span className="text-sm font-bold">รถเที่ยวเปล่ากำลังกลับผ่านเส้นทาง</span>
          </div>

          <div className="absolute left-5 right-5 top-[228px] grid gap-4 md:grid-cols-3">
            <div className="rounded-md border border-sky-100 bg-white p-4 shadow-sm">
              <p className="text-xs font-bold uppercase text-sky-600">Normal price</p>
              <p className="mt-1 text-2xl font-black text-slate-950">฿14,500</p>
              <p className="text-xs text-slate-500">จ้างรถเต็มราคา</p>
            </div>
            <div className="rounded-md border border-emerald-100 bg-white p-4 shadow-sm">
              <p className="text-xs font-bold uppercase text-emerald-600">Empty trip</p>
              <p className="mt-1 text-2xl font-black text-emerald-700">฿9,600</p>
              <p className="text-xs text-slate-500">ถูกลง 34%</p>
            </div>
            <div className="rounded-md border border-teal-100 bg-white p-4 shadow-sm">
              <p className="text-xs font-bold uppercase text-teal-600">CO2 saving</p>
              <p className="mt-1 text-2xl font-black text-teal-700">142 kg</p>
              <p className="text-xs text-slate-500">ประมาณการเบื้องต้น</p>
            </div>
          </div>

          <div className="absolute bottom-5 left-5 right-5 rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
            <div className="flex flex-wrap items-center gap-2">
              {featureNames.map((feature) => (
                <span
                  key={feature}
                  className="inline-flex items-center gap-2 rounded-md bg-slate-50 px-3 py-2 text-xs font-bold text-slate-700"
                >
                  <Building2 className="size-3.5 text-sky-600" aria-hidden />
                  {feature}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="relative z-10 h-10 bg-gradient-to-b from-transparent to-[#f6fbff]" />
    </section>
  );
}
