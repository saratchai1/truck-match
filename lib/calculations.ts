import { emptyTrips, industrialEstates, successfulMatches } from "@/data/mockData";
import type { EmptyTrip, Region, SearchInput, TripMatch, TruckType } from "@/types/logistics";

export const emissionFactors: Record<TruckType, number> = {
  "รถ 4 ล้อ": 0.25,
  "รถ 6 ล้อ": 0.45,
  "รถ 10 ล้อ": 0.75,
  "รถเทรลเลอร์": 1.1,
  "รถตู้คอนเทนเนอร์": 1.2,
};

export function formatThaiBaht(value: number) {
  return new Intl.NumberFormat("th-TH", {
    style: "currency",
    currency: "THB",
    maximumFractionDigits: 0,
  }).format(value);
}

export function formatNumber(value: number, maximumFractionDigits = 0) {
  return new Intl.NumberFormat("th-TH", {
    maximumFractionDigits,
  }).format(value);
}

export function calculateSavingAmount(normalPrice: number, emptyTripPrice: number) {
  return Math.max(normalPrice - emptyTripPrice, 0);
}

export function calculateSavingPercent(normalPrice: number, emptyTripPrice: number) {
  if (normalPrice <= 0) return 0;
  return (calculateSavingAmount(normalPrice, emptyTripPrice) / normalPrice) * 100;
}

export function calculateCo2ReducedKg(distanceKm: number, truckType: TruckType) {
  return distanceKm * emissionFactors[truckType];
}

export function getEstateRegion(estateName: string): Region | undefined {
  return industrialEstates.find((estate) => estate.name === estateName)?.region;
}

function enrichTrip(trip: EmptyTrip, matchType: TripMatch["matchType"], similarityNote: string): TripMatch {
  return {
    ...trip,
    matchType,
    savingAmount: calculateSavingAmount(trip.normalPrice, trip.emptyTripPrice),
    savingPercent: calculateSavingPercent(trip.normalPrice, trip.emptyTripPrice),
    co2ReducedKg: calculateCo2ReducedKg(trip.distanceKm, trip.truckType),
    similarityNote,
  };
}

export function findMatches(input: SearchInput): TripMatch[] {
  const exactMatches = emptyTrips.filter(
    (trip) =>
      trip.origin === input.origin &&
      trip.destination === input.destination &&
      trip.truckType === input.truckType &&
      trip.availableDate === input.date &&
      trip.remainingCapacityTon >= input.weightTon,
  );

  if (exactMatches.length > 0) {
    return exactMatches
      .map((trip) => enrichTrip(trip, "ตรงเส้นทาง", "ต้นทาง ปลายทาง ประเภทรถ และวันที่ตรงกับคำขอ"))
      .sort((a, b) => b.savingPercent - a.savingPercent);
  }

  const originRegion = getEstateRegion(input.origin);
  const nearbyMatches = emptyTrips.filter((trip) => {
    const tripRegion = getEstateRegion(trip.origin);
    return (
      tripRegion === originRegion &&
      trip.destination === input.destination &&
      trip.truckType === input.truckType &&
      trip.availableDate === input.date &&
      trip.remainingCapacityTon >= input.weightTon
    );
  });

  const fallbackSameRegion = nearbyMatches.length > 0
    ? nearbyMatches
    : emptyTrips.filter((trip) => {
        const tripRegion = getEstateRegion(trip.origin);
        return (
          tripRegion === originRegion &&
          trip.truckType === input.truckType &&
          trip.availableDate === input.date &&
          trip.remainingCapacityTon >= input.weightTon
        );
      });

  return fallbackSameRegion
    .map((trip) =>
      enrichTrip(
        trip,
        "เส้นทางใกล้เคียง",
        trip.destination === input.destination
          ? "ต้นทางอยู่ในภูมิภาคเดียวกันและปลายทางตรงกัน"
          : "รถว่างอยู่ในภูมิภาคเดียวกัน ระบบแนะนำเป็นตัวเลือกใกล้เคียง",
      ),
    )
    .sort((a, b) => b.savingPercent - a.savingPercent)
    .slice(0, 4);
}

export function getDashboardTotals() {
  const saving = successfulMatches.reduce((sum, match) => sum + match.savingAmount, 0);
  const co2 = successfulMatches.reduce((sum, match) => sum + match.co2ReducedKg, 0);
  const utilizedTrips = successfulMatches.length;

  return {
    availableTripsToday: emptyTrips.filter((trip) => trip.availableDate === "2026-05-09").length,
    pendingRequests: 24,
    totalSaving: saving,
    totalCo2ReducedKg: co2,
    utilizationRate: Math.round((utilizedTrips / emptyTrips.length) * 100),
  };
}
