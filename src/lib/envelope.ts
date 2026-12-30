import type { FlightEnvelope, Performance } from "./schema";
import { toKmh, toMetres } from "./units";

export interface EnvelopePoint {
  speedKmh: number;
  altitudeM: number;
}

export interface EnvelopeSeries {
  id: string;
  label: string;
  points: EnvelopePoint[];
}

export interface EnvelopeModel {
  mode: "sourced" | "derived" | "unavailable";
  series: EnvelopeSeries[];
  referenceArea: EnvelopePoint[];
  xMaxKmh: number;
  yMaxM: number;
  maxSpeedKmh: number | null;
  cruiseSpeedKmh: number | null;
  serviceCeilingM: number | null;
  note?: string;
}

function toPoint(speedKmh: number, altitudeM: number): EnvelopePoint {
  return { speedKmh, altitudeM };
}

/**
 * Produces the data used by the flight-envelope figure.
 *
 * "derived" plots a clearly-labelled reference area built from published
 * performance ceilings, not a claimed aerodynamic envelope. "sourced" plots
 * curves transcribed from a source. "unavailable" shows no curve at all.
 */
export function buildEnvelopeModel(
  performance: Performance,
  envelope: FlightEnvelope,
): EnvelopeModel {
  const maxSpeedKmh = toKmh(performance.maxSpeed);
  const cruiseSpeedKmh = toKmh(performance.cruiseSpeed);
  const serviceCeilingM = toMetres(performance.serviceCeiling);

  if (envelope.mode === "sourced" && envelope.curves?.length) {
    const series: EnvelopeSeries[] = envelope.curves
      .map((curve) => ({
        id: curve.id,
        label: curve.label,
        points: curve.points
          .map((point) => {
            const speed = toKmh(point.speed);
            const altitude = toMetres(point.altitude);
            return speed !== null && altitude !== null ? toPoint(speed, altitude) : null;
          })
          .filter((point): point is EnvelopePoint => point !== null),
      }))
      .filter((curve) => curve.points.length >= 2);

    if (series.length > 0) {
      const allPoints = series.flatMap((curve) => curve.points);
      const xMax = Math.max(...allPoints.map((point) => point.speedKmh));
      const yMax = Math.max(...allPoints.map((point) => point.altitudeM));
      return {
        mode: "sourced",
        series,
        referenceArea: [],
        xMaxKmh: xMax * 1.08,
        yMaxM: yMax * 1.06,
        maxSpeedKmh,
        cruiseSpeedKmh,
        serviceCeilingM,
        note: envelope.note,
      };
    }
  }

  if (maxSpeedKmh === null || serviceCeilingM === null) {
    return {
      mode: "unavailable",
      series: [],
      referenceArea: [],
      xMaxKmh: 0,
      yMaxM: 0,
      maxSpeedKmh,
      cruiseSpeedKmh,
      serviceCeilingM,
      note: envelope.note,
    };
  }

  // Fixed visual rule for the reference diagram. The numbers are fractions of
  // verified ceilings and are intentionally not presented as a real envelope.
  const s = maxSpeedKmh;
  const c = serviceCeilingM;
  const referenceArea: EnvelopePoint[] = [
    toPoint(0.1 * s, 0),
    toPoint(0.95 * s, 0),
    toPoint(s, 0.35 * c),
    toPoint(0.92 * s, 0.68 * c),
    toPoint(0.78 * s, 0.88 * c),
    toPoint(0.6 * s, c),
    toPoint(0.34 * s, c),
    toPoint(0.2 * s, 0.8 * c),
    toPoint(0.13 * s, 0.45 * c),
  ];

  return {
    mode: "derived",
    series: [],
    referenceArea,
    xMaxKmh: s * 1.08,
    yMaxM: c * 1.06,
    maxSpeedKmh,
    cruiseSpeedKmh,
    serviceCeilingM,
    note: envelope.note,
  };
}
