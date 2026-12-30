import type { Quantity } from "./schema";

const KNOTS_TO_KMH = 1.852;
const MACH_TO_KMH = 1225;
const FT_TO_M = 0.3048;
const LB_TO_KG = 0.45359237;
const NMI_TO_KM = 1.852;
const FT3_TO_M3 = 0.028316846592;

/** Convert a speed quantity to km/h for filtering and sorting. */
export function toKmh(quantity: Quantity | undefined): number | null {
  if (!quantity) return null;
  switch (quantity.unit) {
    case "km/h":
      return quantity.value;
    case "kt":
      return quantity.value * KNOTS_TO_KMH;
    case "Mach":
      return quantity.value * MACH_TO_KMH;
    default:
      return null;
  }
}

/** Convert a distance/altitude quantity to metres. */
export function toMetres(quantity: Quantity | undefined): number | null {
  if (!quantity) return null;
  switch (quantity.unit) {
    case "m":
      return quantity.value;
    case "km":
      return quantity.value * 1000;
    case "ft":
      return quantity.value * FT_TO_M;
    default:
      return null;
  }
}

/** Convert a range quantity to kilometres. */
export function toKilometres(quantity: Quantity | undefined): number | null {
  if (!quantity) return null;
  switch (quantity.unit) {
    case "km":
      return quantity.value;
    case "nmi":
      return quantity.value * NMI_TO_KM;
    case "m":
      return quantity.value / 1000;
    default:
      return null;
  }
}

/** Convert a mass quantity to kilograms. */
export function toKilograms(quantity: Quantity | undefined): number | null {
  if (!quantity) return null;
  switch (quantity.unit) {
    case "kg":
      return quantity.value;
    case "lb":
      return quantity.value * LB_TO_KG;
    default:
      return null;
  }
}

export function toCubicMetres(quantity: Quantity | undefined): number | null {
  if (!quantity) return null;
  switch (quantity.unit) {
    case "m³":
      return quantity.value;
    case "ft³":
      return quantity.value * FT3_TO_M3;
    default:
      return null;
  }
}

const UNIT_LABELS: Record<string, string> = {
  m: "m",
  km: "km",
  ft: "ft",
  kg: "kg",
  lb: "lb",
  "km/h": "km/h",
  kt: "kt",
  Mach: "Mach",
  nmi: "nmi",
  "m/s": "m/s",
  "ft/min": "ft/min",
  kN: "kN",
  lbf: "lbf",
  kW: "kW",
  hp: "hp",
  "m²": "m²",
  "ft²": "ft²",
  "m³": "m³",
  "ft³": "ft³",
  "kg/m²": "kg/m²",
  ratio: "",
};

export function unitLabel(unit: string): string {
  return UNIT_LABELS[unit] ?? unit;
}

/** Format a quantity for display, with a stable number format and unit. */
export function formatQuantity(quantity: Quantity | undefined, options?: { withUnit?: boolean }): string {
  if (!quantity) return "—";
  const { value, unit } = quantity;
  const abs = Math.abs(value);
  const maximumFractionDigits = abs >= 1000 ? 0 : abs >= 100 ? 0 : abs >= 10 ? 1 : abs >= 1 ? 2 : 3;
  const number = new Intl.NumberFormat("zh-CN", { maximumFractionDigits }).format(value);
  if (options?.withUnit === false) return number;
  const label = unitLabel(unit);
  if (unit === "Mach") return `Mach ${number}`;
  return label ? `${number} ${label}` : number;
}

/** Convert for compact card display; values in data are normally already metric. */
export function formatSpeed(quantity: Quantity | undefined): string {
  if (!quantity) return "—";
  if (quantity.unit === "Mach") return `Mach ${quantity.value.toFixed(quantity.value >= 10 ? 0 : 1)}`;
  const kmh = toKmh(quantity);
  if (kmh === null) return formatQuantity(quantity);
  return `${new Intl.NumberFormat("zh-CN", { maximumFractionDigits: 0 }).format(kmh)} km/h`;
}

export function formatAltitude(quantity: Quantity | undefined): string {
  if (!quantity) return "—";
  const metres = toMetres(quantity);
  if (metres === null) return formatQuantity(quantity);
  if (metres >= 10000) {
    return `${new Intl.NumberFormat("zh-CN", { maximumFractionDigits: 1 }).format(metres / 1000)} km`;
  }
  return `${new Intl.NumberFormat("zh-CN", { maximumFractionDigits: 0 }).format(metres)} m`;
}

export function formatRange(quantity: Quantity | undefined): string {
  if (!quantity) return "—";
  const km = toKilometres(quantity);
  if (km === null) return formatQuantity(quantity);
  return `${new Intl.NumberFormat("zh-CN", { maximumFractionDigits: 0 }).format(km)} km`;
}

export function formatMass(quantity: Quantity | undefined): string {
  if (!quantity) return "—";
  const kg = toKilograms(quantity);
  if (kg === null) return formatQuantity(quantity);
  if (kg >= 1000) {
    return `${new Intl.NumberFormat("zh-CN", { maximumFractionDigits: 1 }).format(kg / 1000)} t`;
  }
  return `${new Intl.NumberFormat("zh-CN", { maximumFractionDigits: 0 }).format(kg)} kg`;
}

export function quantityNumber(quantity: Quantity | undefined): number | null {
  return quantity ? quantity.value : null;
}

export function formatYear(date: string | null | undefined): string {
  if (!date) return "—";
  const year = date.slice(0, 4);
  return year;
}

export function formatKmhNumber(value: number | null): string {
  if (value === null) return "—";
  return `${new Intl.NumberFormat("zh-CN", { maximumFractionDigits: 0 }).format(value)} km/h`;
}

export function formatAltitudeNumber(value: number | null): string {
  if (value === null) return "—";
  if (value >= 10000) {
    return `${new Intl.NumberFormat("zh-CN", { maximumFractionDigits: 1 }).format(value / 1000)} km`;
  }
  return `${new Intl.NumberFormat("zh-CN", { maximumFractionDigits: 0 }).format(value)} m`;
}

export function formatMassKg(value: number | null): string {
  if (value === null) return "—";
  if (value >= 1000) {
    return `${new Intl.NumberFormat("zh-CN", { maximumFractionDigits: 1 }).format(value / 1000)} t`;
  }
  return `${new Intl.NumberFormat("zh-CN", { maximumFractionDigits: 0 }).format(value)} kg`;
}

export function formatRangeKm(value: number | null): string {
  if (value === null) return "—";
  return `${new Intl.NumberFormat("zh-CN", { maximumFractionDigits: 0 }).format(value)} km`;
}
