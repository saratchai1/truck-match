import type { LucideIcon } from "lucide-react";

export type Region = "ภาคกลาง" | "ภาคตะวันออก" | "ภาคใต้" | "ภาคเหนือ";

export type TruckType =
  | "รถ 4 ล้อ"
  | "รถ 6 ล้อ"
  | "รถ 10 ล้อ"
  | "รถเทรลเลอร์"
  | "รถตู้คอนเทนเนอร์";

export type GoodsType =
  | "ชิ้นส่วนยานยนต์"
  | "สินค้าอุปโภคบริโภค"
  | "อาหารและเครื่องดื่ม"
  | "สินค้าอิเล็กทรอนิกส์"
  | "เคมีภัณฑ์ไม่อันตราย"
  | "บรรจุภัณฑ์";

export type IndustrialEstate = {
  name: string;
  region: Region;
  province: string;
  lat: number;
  lng: number;
};

export type Destination = {
  name: string;
  type: "ICD" | "Port" | "Airport" | "Distribution Center" | "Border";
  region: Region;
  lat: number;
  lng: number;
};

export type EmptyTrip = {
  id: string;
  origin: string;
  destination: string;
  company: string;
  truckType: TruckType;
  availableDate: string;
  availableTime: string;
  normalPrice: number;
  emptyTripPrice: number;
  distanceKm: number;
  reliabilityScore: number;
  remainingCapacityTon: number;
  routeNote: string;
};

export type ShipmentRequest = {
  id: string;
  factoryName: string;
  origin: string;
  destination: string;
  truckType: TruckType;
  requestedDate: string;
  weightTon: number;
  goodsType: GoodsType;
  status: "รอจับคู่" | "จับคู่แล้ว" | "กำลังยืนยัน";
};

export type MatchRecord = {
  id: string;
  tripId: string;
  requestId: string;
  matchedAt: string;
  savingAmount: number;
  co2ReducedKg: number;
  status: "จองแล้ว" | "กำลังขนส่ง" | "ส่งสำเร็จ";
};

export type SearchInput = {
  origin: string;
  destination: string;
  date: string;
  truckType: TruckType;
  weightTon: number;
  goodsType: GoodsType;
};

export type TripMatch = EmptyTrip & {
  matchType: "ตรงเส้นทาง" | "เส้นทางใกล้เคียง";
  savingAmount: number;
  savingPercent: number;
  co2ReducedKg: number;
  similarityNote: string;
};

export type NavItem = {
  id: string;
  label: string;
  icon: LucideIcon;
};
