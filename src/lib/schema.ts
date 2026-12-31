import { z } from "zod";

const idPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const datePattern = /^\d{4}(?:-\d{2}(?:-\d{2})?)?$/;
const accessDatePattern = /^\d{4}-\d{2}-\d{2}$/;

export const IdSchema = z.string().regex(idPattern, "ID 只能使用小写字母、数字和连字符");
export const DateSchema = z.string().regex(datePattern, "日期格式应为 YYYY、YYYY-MM 或 YYYY-MM-DD");
export const AccessDateSchema = z
  .string()
  .regex(accessDatePattern, "访问日期格式应为 YYYY-MM-DD");

export const units = [
  "m",
  "km",
  "ft",
  "kg",
  "lb",
  "km/h",
  "kt",
  "Mach",
  "nmi",
  "m/s",
  "ft/min",
  "kN",
  "lbf",
  "kW",
  "hp",
  "m²",
  "ft²",
  "m³",
  "ft³",
  "kg/m²",
  "ratio",
] as const;

export const UnitSchema = z.enum(units);
export const BasisSchema = z.enum(["official", "reported", "estimated", "calculated"]);

export const SourceSchema = z.object({
  id: IdSchema,
  title: z.string().min(2),
  publisher: z.string().min(1).optional(),
  url: z.string().url(),
  accessedAt: AccessDateSchema,
  type: z.enum(["wikipedia", "official", "commons", "reference", "news", "other"]),
  revision: z.string().optional(),
});
export type Source = z.infer<typeof SourceSchema>;

export const QuantitySchema = z.object({
  value: z.number().finite(),
  unit: UnitSchema,
  basis: BasisSchema.default("reported"),
  note: z.string().min(1).optional(),
  sourceIds: z.array(IdSchema).min(1, "数值必须至少关联一个来源"),
});
export type Quantity = z.infer<typeof QuantitySchema>;

const LocalizedNameSchema = z.object({
  zh: z.string().min(1),
  en: z.string().min(1),
});

export const StatusSchema = z.enum([
  "in-service",
  "testing",
  "prototype",
  "planned",
  "retired",
  "cancelled",
  "unknown",
]);
export type AircraftStatus = z.infer<typeof StatusSchema>;

const CountRangeSchema = z
  .object({
    min: z.number().int().nonnegative(),
    max: z.number().int().nonnegative(),
    note: z.string().optional(),
  })
  .refine((value) => value.max >= value.min, "max 不能小于 min");

const SeatCountSchema = z.object({
  typical: z.number().int().nonnegative().optional(),
  max: z.number().int().nonnegative().optional(),
  note: z.string().optional(),
});

export const OccupancySchema = z.object({
  crew: CountRangeSchema,
  passengers: SeatCountSchema.optional(),
  troops: SeatCountSchema.optional(),
  notes: z.string().optional(),
  sourceIds: z.array(IdSchema).min(1),
});
export type Occupancy = z.infer<typeof OccupancySchema>;

const DimensionsShape = {
  length: QuantitySchema.optional(),
  wingspan: QuantitySchema.optional(),
  rotorDiameter: QuantitySchema.optional(),
  height: QuantitySchema.optional(),
  wingArea: QuantitySchema.optional(),
  notes: z.string().optional(),
};

export const DimensionsSchema = z
  .object(DimensionsShape)
  .superRefine((dimensions, context) => {
    if (!dimensions.length) {
      context.addIssue({ code: "custom", path: ["length"], message: "缺少机长/全长" });
    }
    if (!dimensions.wingspan && !dimensions.rotorDiameter) {
      context.addIssue({
        code: "custom",
        path: ["wingspan"],
        message: "必须提供翼展或旋翼直径",
      });
    }
  });

export const WeightsSchema = z
  .object({
    empty: QuantitySchema.optional(),
    maxTakeoff: QuantitySchema.optional(),
    maxLanding: QuantitySchema.optional(),
    launchMass: QuantitySchema.optional(),
    notes: z.string().optional(),
  })
  .superRefine((weights, context) => {
    if (!weights.empty && !weights.maxTakeoff && !weights.launchMass) {
      context.addIssue({
        code: "custom",
        path: ["maxTakeoff"],
        message: "至少提供空重、最大起飞重量或发射质量中的一项",
      });
    }
  });

export const PerformanceSchema = z.object({
  maxSpeed: QuantitySchema,
  cruiseSpeed: QuantitySchema.optional(),
  range: QuantitySchema.optional(),
  ferryRange: QuantitySchema.optional(),
  combatRadius: QuantitySchema.optional(),
  serviceCeiling: QuantitySchema,
  rateOfClimb: QuantitySchema.optional(),
  thrustToWeight: QuantitySchema.optional(),
  wingLoading: QuantitySchema.optional(),
  notes: z.string().optional(),
});
export type Performance = z.infer<typeof PerformanceSchema>;

export const CargoSchema = z.object({
  maxPayload: QuantitySchema.optional(),
  volume: QuantitySchema.optional(),
  notes: z.string().optional(),
});
export type Cargo = z.infer<typeof CargoSchema>;

export const EnvelopePointSchema = z.object({
  speed: QuantitySchema,
  altitude: QuantitySchema,
});

export const EnvelopeCurveSchema = z.object({
  id: IdSchema,
  label: z.string().min(1),
  points: z.array(EnvelopePointSchema).min(2),
  sourceIds: z.array(IdSchema).min(1),
});

export const FlightEnvelopeSchema = z
  .object({
    mode: z.enum(["sourced", "derived", "unavailable"]),
    note: z.string().min(1).optional(),
    curves: z.array(EnvelopeCurveSchema).optional(),
    sourceIds: z.array(IdSchema).optional(),
  })
  .superRefine((envelope, context) => {
    if (envelope.mode === "sourced" && (!envelope.curves || envelope.curves.length === 0)) {
      context.addIssue({
        code: "custom",
        path: ["curves"],
        message: "sourced 模式必须至少提供一条包线曲线",
      });
    }
  });
export type FlightEnvelope = z.infer<typeof FlightEnvelopeSchema>;

export const PowerplantSchema = z.object({
  count: z.number().int().positive(),
  designation: z.string().min(1),
  type: z.string().min(1),
  thrustDry: QuantitySchema.optional(),
  thrustAfterburner: QuantitySchema.optional(),
  power: QuantitySchema.optional(),
  notes: z.string().optional(),
  sourceIds: z.array(IdSchema).min(1),
});

export const FlightControlSchema = z.object({
  system: z.string().min(1),
  features: z.array(z.string().min(1)).min(1),
  notes: z.string().optional(),
  sourceIds: z.array(IdSchema).min(1),
});

export const LandingGearLayoutSchema = z.enum([
  "tricycle",
  "tailwheel",
  "bicycle",
  "tandem",
  "skid",
  "float",
  "other",
]);

export const LandingGearSchema = z.object({
  layout: LandingGearLayoutSchema,
  retractable: z.boolean(),
  wheelConfig: z.string().optional(),
  notes: z.string().optional(),
  sourceIds: z.array(IdSchema).min(1),
});

export const WeaponRolesSchema = z.enum([
  "air-to-air",
  "air-to-ground",
  "anti-ship",
  "land-attack",
  "anti-radiation",
  "close-air-support",
  "anti-submarine",
  "other",
]);

export const WeaponKindSchema = z.enum([
  "air-to-air-missile",
  "air-to-ground-missile",
  "anti-ship-missile",
  "cruise-missile",
  "ballistic-missile",
  "guided-bomb",
  "unguided-bomb",
  "rocket",
  "gun",
  "torpedo",
  "other",
]);

export const ArmamentWeaponSchema = z.object({
  weaponId: IdSchema,
  roles: z.array(WeaponRolesSchema).min(1),
  integration: z.enum(["integrated", "tested", "planned", "unconfirmed"]),
  notes: z.string().optional(),
  sourceIds: z.array(IdSchema).min(1),
});

export const ArmamentSchema = z.object({
  maxPayload: QuantitySchema,
  hardpoints: z.number().int().nonnegative().optional(),
  internalStations: z.number().int().nonnegative().optional(),
  gun: z.string().optional(),
  // A gun-only fighter may legitimately have no catalogued rocket/missile/bomb.
  // Keep `gun` as the source of truth for those aircraft instead of forcing a
  // placeholder weapon into this list.
  weapons: z.array(ArmamentWeaponSchema).default([]),
  notes: z.string().optional(),
  sourceIds: z.array(IdSchema).min(1),
});
export type Armament = z.infer<typeof ArmamentSchema>;

export const MediaTypeSchema = z.enum([
  "photo",
  "cockpit",
  "cabin",
  "orthographic",
  "cutaway",
  "blueprint",
  "detail",
  "other",
]);

export const MediaSchema = z.object({
  id: IdSchema,
  type: MediaTypeSchema,
  src: z.string().regex(/^\/media\/aircraft\/[a-z0-9-]+\/[^/]+$/, "媒体必须位于本地 /media/aircraft/<id>/ 路径"),
  width: z.number().int().positive().optional(),
  height: z.number().int().positive().optional(),
  alt: z.string().min(1),
  caption: z.string().min(1),
  author: z.string().min(1),
  license: z.object({
    name: z.string().min(1),
    url: z.string().url().optional(),
  }),
  sourceUrl: z.string().url(),
  sourceTitle: z.string().min(1),
});
export type Media = z.infer<typeof MediaSchema>;

export const OverviewParagraphSchema = z.object({
  text: z.string().min(10),
  sourceIds: z.array(IdSchema).min(1).optional(),
});

export const AircraftSchema = z.object({
  id: IdSchema,
  familyId: IdSchema,
  name: LocalizedNameSchema.extend({
    aliases: z.array(z.string().min(1)).default([]),
  }),
  categoryId: IdSchema,
  countryIds: z.array(IdSchema).min(1),
  organizations: z
    .array(
      z.object({
        id: IdSchema,
        role: z.enum(["prime", "designer", "manufacturer", "partner", "licensee"]),
        note: z.string().optional(),
      }),
    )
    .min(1),
  status: StatusSchema,
  firstFlight: DateSchema,
  introduced: DateSchema.optional(),
  retired: DateSchema.optional(),
  summary: z.string().min(20),
  overview: z.array(OverviewParagraphSchema).min(1),
  tags: z.array(z.string().min(1)).default([]),
  occupancy: OccupancySchema,
  dimensions: DimensionsSchema,
  weights: WeightsSchema,
  cargo: CargoSchema.optional(),
  performance: PerformanceSchema,
  flightEnvelope: FlightEnvelopeSchema,
  powerplant: z.array(PowerplantSchema).min(1),
  flightControl: FlightControlSchema,
  landingGear: LandingGearSchema,
  armament: ArmamentSchema.optional(),
  media: z.array(MediaSchema).default([]),
  sources: z.array(SourceSchema).min(1),
  lastReviewed: AccessDateSchema,
});
export type Aircraft = z.infer<typeof AircraftSchema>;
export type AircraftInput = z.input<typeof AircraftSchema>;

export const CategorySchema = z.object({
  id: IdSchema,
  name: LocalizedNameSchema,
  slug: IdSchema,
  tagline: z.string().min(1),
  description: z.string().min(1),
  icon: z.string().min(1),
  order: z.number().int(),
});
export type Category = z.infer<typeof CategorySchema>;

export const CountrySchema = z.object({
  id: IdSchema,
  name: LocalizedNameSchema,
  aliases: z.array(z.string()).default([]),
  iso: z.string().optional(),
  historical: z.boolean().default(false),
  period: z.string().optional(),
});
export type Country = z.infer<typeof CountrySchema>;

export const OrganizationSchema = z.object({
  id: IdSchema,
  name: LocalizedNameSchema,
  aliases: z.array(z.string()).default([]),
  countryIds: z.array(IdSchema).min(1),
  kind: z.enum([
    "company",
    "design_bureau",
    "division",
    "consortium",
    "state_entity",
    "agency",
  ]),
  parentId: IdSchema.optional(),
  founded: DateSchema.optional(),
  notes: z.string().optional(),
});
export type Organization = z.infer<typeof OrganizationSchema>;

export const WeaponSchema = z.object({
  id: IdSchema,
  name: LocalizedNameSchema.extend({
    aliases: z.array(z.string()).default([]),
  }),
  kind: WeaponKindSchema,
  roles: z.array(WeaponRolesSchema).min(1),
  originCountryIds: z.array(IdSchema).min(1),
  summary: z.string().min(10),
  guidance: z.string().optional(),
  sources: z.array(SourceSchema).min(1),
});
export type Weapon = z.infer<typeof WeaponSchema>;

export const FamilyVariantSchema = z.object({
  id: IdSchema,
  designation: z.string().min(1),
  designationEn: z.string().optional(),
  year: DateSchema.optional(),
  status: StatusSchema,
  aircraftId: IdSchema.optional(),
  summary: z.string().min(4),
  sourceIds: z.array(IdSchema).min(1),
});
export type FamilyVariant = z.infer<typeof FamilyVariantSchema>;

export const FamilySchema = z.object({
  id: IdSchema,
  name: LocalizedNameSchema,
  aliases: z.array(z.string()).default([]),
  summary: z.string().min(10),
  timeline: z.array(FamilyVariantSchema).min(1),
  sources: z.array(SourceSchema).min(1),
});
export type Family = z.infer<typeof FamilySchema>;

export const CategoriesFileSchema = z.object({ categories: z.array(CategorySchema) });
export const CountriesFileSchema = z.object({ countries: z.array(CountrySchema) });
export const OrganizationsFileSchema = z.object({ organizations: z.array(OrganizationSchema) });
export const WeaponsFileSchema = z.object({ weapons: z.array(WeaponSchema) });
