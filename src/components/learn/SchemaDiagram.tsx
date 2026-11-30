import { useState } from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Card from '../ui/Card';

interface TableDef {
  id: string;
  name: string;
  x: number;
  y: number;
  fields: { name: string; type: string; fk?: boolean; pk?: boolean }[];
}

const W = 820;
const BOX_W = 190;
const ROW_H = 20;
const HEADER_H = 28;

const TABLES: TableDef[] = [
  {
    id: 'users',
    name: 'users',
    x: 40,
    y: 20,
    fields: [
      { name: 'id', type: 'uuid', pk: true },
      { name: 'name', type: 'varchar' },
      { name: 'email', type: 'varchar' },
      { name: 'role', type: 'varchar' },
    ],
  },
  {
    id: 'categories',
    name: 'categories',
    x: 590,
    y: 20,
    fields: [
      { name: 'id', type: 'uuid', pk: true },
      { name: 'name', type: 'varchar' },
    ],
  },
  {
    id: 'products',
    name: 'products',
    x: 315,
    y: 210,
    fields: [
      { name: 'id', type: 'uuid', pk: true },
      { name: 'seller_id', type: 'uuid', fk: true },
      { name: 'category_id', type: 'uuid', fk: true },
      { name: 'name', type: 'varchar' },
      { name: 'price', type: 'numeric' },
      { name: 'stock', type: 'integer' },
    ],
  },
  {
    id: 'orders',
    name: 'orders',
    x: 40,
    y: 400,
    fields: [
      { name: 'id', type: 'uuid', pk: true },
      { name: 'user_id', type: 'uuid', fk: true },
      { name: 'total', type: 'numeric' },
      { name: 'status', type: 'varchar' },
    ],
  },
  {
    id: 'order_items',
    name: 'order_items',
    x: 590,
    y: 400,
    fields: [
      { name: 'id', type: 'serial', pk: true },
      { name: 'order_id', type: 'uuid', fk: true },
      { name: 'product_id', type: 'uuid', fk: true },
      { name: 'quantity', type: 'integer' },
      { name: 'unit_price', type: 'numeric' },
    ],
  },
];

const RELATIONSHIPS: { from: string; to: string }[] = [
  { from: 'products', to: 'users' },
  { from: 'products', to: 'categories' },
  { from: 'orders', to: 'users' },
  { from: 'order_items', to: 'orders' },
  { from: 'order_items', to: 'products' },
];

function boxHeight(t: TableDef) {
  return HEADER_H + t.fields.length * ROW_H + 8;
}

function center(t: TableDef) {
  return { x: t.x + BOX_W / 2, y: t.y + boxHeight(t) / 2 };
}

export default function SchemaDiagram() {
  const [hovered, setHovered] = useState<string | null>(null);
  const byId = Object.fromEntries(TABLES.map((t) => [t.id, t]));
  const H = 420 + boxHeight(TABLES.find((t) => t.id === 'order_items')!);

  return (
    <Card>
      <Typography sx={{ fontWeight: 700, color: 'text.primary', mb: 0.5 }}>Schema at a Glance</Typography>
      <Typography variant="body2" sx={{ color: 'text.secondary', mb: 2 }}>
        Hover a table to trace its relationships.
      </Typography>
      <Box sx={{ overflowX: 'auto' }}>
        <Box component="svg" viewBox={`0 0 ${W} ${H}`} sx={{ width: '100%', minWidth: 600, height: 'auto', display: 'block' }}>
          {RELATIONSHIPS.map((r, i) => {
            const a = center(byId[r.from]);
            const b = center(byId[r.to]);
            const active = hovered === r.from || hovered === r.to;
            return (
              <line
                key={i}
                x1={a.x}
                y1={a.y}
                x2={b.x}
                y2={b.y}
                stroke="var(--accent-primary)"
                strokeWidth={active ? 2 : 1}
                opacity={active ? 0.9 : 0.25}
                strokeDasharray={active ? undefined : '4 4'}
              />
            );
          })}
          {TABLES.map((t) => {
            const h = boxHeight(t);
            const active = hovered === t.id;
            const related = RELATIONSHIPS.some((r) => (r.from === t.id || r.to === t.id) && hovered && (r.from === hovered || r.to === hovered));
            const dim = hovered && !active && !related;
            return (
              <g
                key={t.id}
                onMouseEnter={() => setHovered(t.id)}
                onMouseLeave={() => setHovered(null)}
                style={{ cursor: 'pointer', opacity: dim ? 0.45 : 1, transition: 'opacity 0.2s ease' }}
              >
                <rect
                  x={t.x}
                  y={t.y}
                  width={BOX_W}
                  height={h}
                  rx={6}
                  fill="var(--bg-primary)"
                  stroke="var(--accent-primary)"
                  strokeWidth={active ? 2 : 1}
                />
                <rect x={t.x} y={t.y} width={BOX_W} height={HEADER_H} rx={6} fill="var(--accent-primary)" opacity={active ? 1 : 0.85} />
                <rect x={t.x} y={t.y + HEADER_H - 6} width={BOX_W} height={6} fill="var(--accent-primary)" opacity={active ? 1 : 0.85} />
                <text x={t.x + 10} y={t.y + 19} fontSize={13} fontWeight={700} fill="#ffffff" fontFamily="ui-monospace, monospace">
                  {t.name}
                </text>
                {t.fields.map((f, i) => (
                  <g key={f.name}>
                    <text
                      x={t.x + 10}
                      y={t.y + HEADER_H + i * ROW_H + 14}
                      fontSize={11}
                      fontFamily="ui-monospace, monospace"
                      fill={f.pk ? 'var(--accent-primary)' : f.fk ? 'var(--text-primary)' : 'var(--text-secondary)'}
                      fontWeight={f.pk ? 700 : 400}
                    >
                      {f.pk ? '●' : f.fk ? '○' : ' '} {f.name}
                    </text>
                    <text
                      x={t.x + BOX_W - 10}
                      y={t.y + HEADER_H + i * ROW_H + 14}
                      fontSize={10}
                      fontFamily="ui-monospace, monospace"
                      fill="var(--text-secondary)"
                      textAnchor="end"
                      opacity={0.7}
                    >
                      {f.type}
                    </text>
                  </g>
                ))}
              </g>
            );
          })}
        </Box>
      </Box>
    </Card>
  );
}
