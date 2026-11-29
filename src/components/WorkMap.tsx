import { useState } from 'react';
import { ComposableMap, Geographies, Geography, Marker } from 'react-simple-maps';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { workLocations } from '../data/workLocations';

// A lightweight, publicly-hosted world topology (the standard data source
// used by react-simple-maps' own docs) — avoids bundling map geometry.
const GEO_URL = 'https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json';

interface WorkMapProps {
  /** Experience page: hover shows a tooltip. Home page: pins only, no interaction. */
  interactive?: boolean;
  height?: number;
}

export default function WorkMap({ interactive = false, height = 320 }: WorkMapProps) {
  const [hovered, setHovered] = useState<string | null>(null);
  const activeLocation = workLocations.find((l) => l.company === hovered);

  return (
    <Box sx={{ position: 'relative', width: '100%', height }}>
      <ComposableMap projection="geoMercator" projectionConfig={{ scale: 120, center: [60, 10] }} style={{ width: '100%', height: '100%' }}>
        <Geographies geography={GEO_URL}>
          {({ geographies }) =>
            geographies.map((geo) => (
              <Geography
                key={geo.rsmKey}
                geography={geo}
                fill="var(--border-color)"
                stroke="var(--bg-primary)"
                strokeWidth={0.5}
                style={{ default: { outline: 'none' }, hover: { outline: 'none' }, pressed: { outline: 'none' } }}
              />
            ))
          }
        </Geographies>
        {workLocations.map(({ company, coordinates }) => (
          <Marker
            key={company}
            coordinates={coordinates}
            onMouseEnter={() => interactive && setHovered(company)}
            onMouseLeave={() => interactive && setHovered(null)}
          >
            <circle
              r={5}
              fill="var(--accent-primary)"
              stroke="#ffffff"
              strokeWidth={1.5}
              style={{ cursor: interactive ? 'pointer' : 'default' }}
            />
          </Marker>
        ))}
      </ComposableMap>

      {interactive && activeLocation && (
        <Box
          sx={{
            position: 'absolute',
            bottom: 12,
            left: 12,
            bgcolor: 'text.primary',
            color: 'background.paper',
            px: 1.5,
            py: 1,
            borderRadius: 1,
            pointerEvents: 'none',
            maxWidth: 240,
          }}
        >
          <Typography sx={{ fontSize: '0.8125rem', fontWeight: 700, color: 'inherit' }}>{activeLocation.company}</Typography>
          <Typography sx={{ fontSize: '0.75rem', color: 'inherit', opacity: 0.8 }}>
            {activeLocation.city}, {activeLocation.country} · {activeLocation.years}
          </Typography>
        </Box>
      )}
    </Box>
  );
}
