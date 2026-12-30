import { describe, expect, it } from "vitest";
import { formatAltitude, formatMass, formatRange, formatSpeed, toKilograms, toKilometres, toKmh, toMetres } from "../units";
import type { Quantity } from "../schema";

const quantity = (value: number, unit: Quantity["unit"]): Quantity => ({
  value,
  unit,
  basis: "reported",
  sourceIds: ["s1"],
});

describe("unit conversion helpers", () => {
  it("normalises speeds to km/h", () => {
    expect(toKmh(quantity(2, "Mach"))).toBe(2450);
    expect(toKmh(quantity(100, "kt"))).toBeCloseTo(185.2, 1);
    expect(toKmh(quantity(1200, "km/h"))).toBe(1200);
  });

  it("normalises altitudes to metres", () => {
    expect(toMetres(quantity(20, "km"))).toBe(20000);
    expect(toMetres(quantity(65000, "ft"))).toBeCloseTo(19812, 0);
    expect(toMetres(quantity(500, "m"))).toBe(500);
  });

  it("normalises ranges and masses", () => {
    expect(toKilometres(quantity(1600, "nmi"))).toBeCloseTo(2963.2, 1);
    expect(toKilograms(quantity(1000, "lb"))).toBeCloseTo(453.592, 2);
  });

  it("formats compact display values", () => {
    expect(formatSpeed(quantity(2414, "km/h"))).toBe("2,414 km/h");
    expect(formatSpeed(quantity(2.25, "Mach"))).toBe("Mach 2.3");
    expect(formatAltitude(quantity(19812, "m"))).toBe("19.8 km");
    expect(formatRange(quantity(1600, "nmi"))).toBe("2,963 km");
    expect(formatMass(quantity(38000, "kg"))).toBe("38 t");
  });
});
