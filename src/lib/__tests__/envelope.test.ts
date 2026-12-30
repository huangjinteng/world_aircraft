import { describe, expect, it } from "vitest";
import { buildEnvelopeModel } from "../envelope";
import type { FlightEnvelope, Performance, Quantity } from "../schema";

const quantity = (value: number, unit: Quantity["unit"]): Quantity => ({
  value,
  unit,
  basis: "reported",
  sourceIds: ["s1"],
});

const basePerformance: Performance = {
  maxSpeed: quantity(2414, "km/h"),
  cruiseSpeed: quantity(1870, "km/h"),
  serviceCeiling: quantity(19812, "m"),
  range: quantity(2960, "km"),
};

describe("flight envelope model", () => {
  it("builds a clearly-labelled derived reference from published ceilings", () => {
    const envelope: FlightEnvelope = {
      mode: "derived",
      note: "reference",
    };
    const model = buildEnvelopeModel(basePerformance, envelope);
    expect(model.mode).toBe("derived");
    expect(model.referenceArea.length).toBeGreaterThan(5);
    expect(model.xMaxKmh).toBeGreaterThan(2414);
    expect(model.yMaxM).toBeGreaterThan(19812);
    expect(model.series).toHaveLength(0);
    expect(Math.max(...model.referenceArea.map((point) => point.altitudeM))).toBe(19812);
  });

  it("uses sourced curves when they are present", () => {
    const envelope: FlightEnvelope = {
      mode: "sourced",
      curves: [
        {
          id: "max-speed",
          label: "最大速度",
          points: [
            { speed: quantity(800, "km/h"), altitude: quantity(0, "m") },
            { speed: quantity(2000, "km/h"), altitude: quantity(15000, "m") },
          ],
          sourceIds: ["s1"],
        },
      ],
    };
    const model = buildEnvelopeModel(basePerformance, envelope);
    expect(model.mode).toBe("sourced");
    expect(model.series).toHaveLength(1);
    expect(model.series[0]?.points).toHaveLength(2);
    expect(model.referenceArea).toHaveLength(0);
  });

  it("does not fabricate geometry when basic ceilings are not numeric", () => {
    const envelope: FlightEnvelope = { mode: "derived" };
    const performance: Performance = {
      maxSpeed: quantity(2.25, "Mach"),
      serviceCeiling: quantity(600, "km"),
    };
    const model = buildEnvelopeModel(performance, envelope);
    // Mach and km are still numeric; the model remains available unless a
    // conversion is actually impossible.
    expect(model.mode).toBe("derived");

    const unavailable = buildEnvelopeModel(
      {
        maxSpeed: { ...quantity(1, "ratio") },
        serviceCeiling: quantity(65000, "ft"),
      },
      { mode: "derived" },
    );
    expect(unavailable.mode).toBe("unavailable");
  });
});
