export interface WorkLocation {
  company: string;
  city: string;
  country: string;
  years: string;
  /** [longitude, latitude] */
  coordinates: [number, number];
}

// Mirrors the `experiences` roles in src/data.ts — company names, cities,
// and periods are sourced directly from the resume. The one-off freelance
// era ("The Freelance Vigilante", 2011–2019, no fixed single location) is
// intentionally left off the map.
export const workLocations: WorkLocation[] = [
  { company: 'LearnWithAndi', city: 'Batam', country: 'Indonesia', years: 'Aug 2025 – Present', coordinates: [104.0305, 1.1301] },
  { company: 'Devshore Partners, s.r.o.', city: 'Bratislava', country: 'Slovakia', years: 'Oct 2023 – Present', coordinates: [17.1077, 48.1486] },
  { company: 'TiketQ', city: 'Batam', country: 'Indonesia', years: 'Jun 2023 – Present', coordinates: [104.0305, 1.1301] },
  { company: 'RevoU', city: 'Jakarta', country: 'Indonesia', years: 'Jan 2023 – Apr 2024', coordinates: [106.8456, -6.2088] },
  { company: 'Glints', city: 'Singapore', country: 'Singapore', years: 'Jan 2022 – Apr 2023', coordinates: [103.8198, 1.3521] },
  { company: 'PT. Mitra Kuadran Teknologi', city: 'Batam', country: 'Indonesia', years: 'Nov 2021 – Dec 2021', coordinates: [104.0305, 1.1301] },
  { company: 'Glints Academy', city: 'Singapore', country: 'Singapore', years: 'Nov 2020 – Dec 2021', coordinates: [103.8198, 1.3521] },
  { company: 'Gerakan Nasional 1000 Startup Digital', city: 'Batam', country: 'Indonesia', years: 'Sep 2020 – Feb 2021', coordinates: [104.0305, 1.1301] },
  { company: 'Talent Tribe Asia', city: 'Singapore', country: 'Singapore', years: 'Feb 2020 – Nov 2020', coordinates: [103.8198, 1.3521] },
  { company: 'Webimp, pte. ltd.', city: 'Singapore', country: 'Singapore', years: 'Mar 2019 – Feb 2020', coordinates: [103.8198, 1.3521] },
];
