export interface WorkLocation {
  company: string;
  city: string;
  country: string;
  years: string;
  /** [longitude, latitude] */
  coordinates: [number, number];
}

// Approximate HQ/work locations inferred from each company's name and
// public info (e.g. "s.r.o." -> Czech Republic, "Pte. Ltd." -> Singapore).
// Flagged for the user to verify/correct — data.ts itself has no geo data.
export const workLocations: WorkLocation[] = [
  { company: 'LearnWithAndi', city: 'Batam', country: 'Indonesia', years: '2025–Present', coordinates: [104.0305, 1.1301] },
  { company: 'Devshore Partners, s.r.o.', city: 'Prague', country: 'Czech Republic', years: '2023–Present', coordinates: [14.4378, 50.0755] },
  { company: 'TiketQ', city: 'Jakarta', country: 'Indonesia', years: '2022–2023', coordinates: [106.8456, -6.2088] },
  { company: 'RevoU', city: 'Jakarta', country: 'Indonesia', years: '2021–2022', coordinates: [106.8456, -6.2088] },
  { company: 'Glints', city: 'Singapore', country: 'Singapore', years: '2020–2021', coordinates: [103.8198, 1.3521] },
  { company: 'PT. Mitra Kuadran Teknologi', city: 'Batam', country: 'Indonesia', years: '2019–2020', coordinates: [104.0305, 1.1301] },
  { company: 'Talent Tribe Asia', city: 'Singapore', country: 'Singapore', years: '2018–2019', coordinates: [103.8198, 1.3521] },
  { company: 'Webimp, Pte. Ltd.', city: 'Singapore', country: 'Singapore', years: '2017–2018', coordinates: [103.8198, 1.3521] },
];
