import { useState } from 'react';
import { ComposableMap, Geographies, Geography, Marker } from 'react-simple-maps';
import { ZoomableGroup } from 'react-simple-maps/zoom';
import Box from '@mui/material/Box';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import { Plus, Minus, RotateCcw } from 'lucide-react';
import { workLocations } from '../data/workLocations';
import { ASIA_EUROPE_COUNTRIES } from '../data/mapContinents';

// A lightweight, publicly-hosted world topology (the standard data source
// used by react-simple-maps' own docs) — avoids bundling map geometry.
const GEO_URL = 'https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json';

const DEFAULT_CENTER: [number, number] = [60, 15];
const DEFAULT_ZOOM = 1;
const MIN_ZOOM = 1;
const MAX_ZOOM = 8;

interface WorkMapProps {
  /** Experience page: hover shows a tooltip, map is zoomable/pannable. Home page: static pins only. */
  interactive?: boolean;
  height?: number;
}

export default function WorkMap({ interactive = false, height = 320 }: WorkMapProps) {
  const [hovered, setHovered] = useState<string | null>(null);
  const [zoom, setZoom] = useState(DEFAULT_ZOOM);
  const [center, setCenter] = useState<[number, number]>(DEFAULT_CENTER);
  const activeLocation = workLocations.find((l) => l.company === hovered);

  const geographyLayer = (
    <Geographies geography={GEO_URL}>
      {({ geographies }) =>
        geographies
          .filter((geo) => ASIA_EUROPE_COUNTRIES.has(geo.properties.name))
          .map((geo) => (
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
  );

  const markerLayer = workLocations.map(({ company, coordinates }) => (
    <Marker
      key={company}
      coordinates={coordinates}
      onMouseEnter={() => interactive && setHovered(company)}
      onMouseLeave={() => interactive && setHovered(null)}
    >
      <circle
        r={5 / zoom}
        fill="var(--accent-primary)"
        stroke="#ffffff"
        strokeWidth={1.5 / zoom}
        style={{ cursor: interactive ? 'pointer' : 'default' }}
      />
    </Marker>
  ));

  return (
    <Box sx={{ position: 'relative', width: '100%', height }}>
      <ComposableMap projection="geoMercator" projectionConfig={{ scale: 120, center: [60, 10] }} style={{ width: '100%', height: '100%' }}>
        {interactive ? (
          <ZoomableGroup
            center={center}
            zoom={zoom}
            minZoom={MIN_ZOOM}
            maxZoom={MAX_ZOOM}
            onMoveEnd={({ coordinates, zoom: z }) => { setCenter(coordinates); setZoom(z); }}
          >
            {geographyLayer}
            {markerLayer}
          </ZoomableGroup>
        ) : (
          <>
            {geographyLayer}
            {markerLayer}
          </>
        )}
      </ComposableMap>

      {interactive && (
        <Box sx={{ position: 'absolute', top: 8, right: 8, display: 'flex', flexDirection: 'column', gap: 0.5 }}>
          <IconButton
            size="small"
            aria-label="Zoom in"
            onClick={() => setZoom((z) => Math.min(MAX_ZOOM, z * 1.5))}
            sx={{ bgcolor: 'background.paper', border: '1px solid', borderColor: 'divider', '&:hover': { bgcolor: 'action.hover' } }}
          >
            <Plus size={14} />
          </IconButton>
          <IconButton
            size="small"
            aria-label="Zoom out"
            onClick={() => setZoom((z) => Math.max(MIN_ZOOM, z / 1.5))}
            sx={{ bgcolor: 'background.paper', border: '1px solid', borderColor: 'divider', '&:hover': { bgcolor: 'action.hover' } }}
          >
            <Minus size={14} />
          </IconButton>
          <IconButton
            size="small"
            aria-label="Reset view"
            onClick={() => { setZoom(DEFAULT_ZOOM); setCenter(DEFAULT_CENTER); }}
            sx={{ bgcolor: 'background.paper', border: '1px solid', borderColor: 'divider', '&:hover': { bgcolor: 'action.hover' } }}
          >
            <RotateCcw size={14} />
          </IconButton>
        </Box>
      )}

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
