import type {
  Category,
  Country,
  Family,
  Media,
  Organization,
  Weapon,
} from "./schema";

export type WeaponRole =
  | "air-to-air"
  | "air-to-ground"
  | "anti-ship"
  | "land-attack"
  | "anti-radiation"
  | "close-air-support"
  | "anti-submarine"
  | "other";

export interface AircraftIndexEntry {
  id: string;
  familyId: string;
  nameZh: string;
  nameEn: string;
  aliases: string[];
  categoryId: string;
  countryIds: string[];
  organizationIds: string[];
  organizationIdsWithAncestors: string[];
  status: string;
  firstFlight: string;
  firstFlightYear: number | null;
  introduced: string | null;
  introducedYear: number | null;
  summary: string;
  tags: string[];
  crewMax: number;
  passengerMax: number | null;
  passengerTypical: number | null;
  maxSpeedKmh: number | null;
  serviceCeilingM: number | null;
  rangeKm: number | null;
  maxPayloadKg: number | null;
  cargoPayloadKg: number | null;
  weaponIds: string[];
  weaponRoles: WeaponRole[];
  hero: Pick<Media, "src" | "alt" | "caption"> | null;
  imageCount: number;
  sourceCount: number;
}

export interface TaxonomyData {
  categories: Category[];
  countries: Country[];
  organizations: Organization[];
  weapons: Weapon[];
}

export interface DatasetMeta {
  generatedAt: string;
  aircraftCount: number;
  familyCount: number;
}

export type { Category, Country, Family, Organization, Weapon };
