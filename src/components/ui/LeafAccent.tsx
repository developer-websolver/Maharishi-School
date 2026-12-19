export type LeafVariant = 'single' | 'branch' | 'peepal' | 'fan' | 'vine'

interface LeafAccentProps {
  /** Which leaf drawing to show. Each section of the page uses a different one. */
  variant: LeafVariant
  /** Position, size and colour (with opacity) come from the classes. */
  className?: string
}

// Leaf shapes, each drawn from the origin and pointing along +x.
const POINTED = 'M0 0C10-12 32-12 42 0C32 12 10 12 0 0Z' // pointed oval, like the logo leaves
const NARROW = 'M0 0C10-5 30-5 44 0C30 5 10 5 0 0Z'
const PEEPAL = 'M0 0C4-14 20-16 30-8C36-4 40-1 48 0C40 1 36 4 30 8C20 16 4 14 0 0Z' // heart base, long tip

function Leaf({ d, x, y, rotate, scale = 1 }: { d: string; x: number; y: number; rotate: number; scale?: number }) {
  return <path d={d} transform={`translate(${x} ${y}) rotate(${rotate}) scale(${scale})`} />
}

const strokeProps = { fill: 'none', stroke: 'currentColor', strokeLinecap: 'round' } as const

const DRAWINGS: Record<LeafVariant, { viewBox: string; content: React.ReactNode }> = {
  // Two single leaves with a centre vein.
  single: {
    viewBox: '0 0 160 120',
    content: (
      <>
        {[
          [18, 98, -40, 2.4],
          [72, 112, -10, 1.8],
        ].map(([x, y, rotate, scale]) => (
          <g key={x} transform={`translate(${x} ${y}) rotate(${rotate}) scale(${scale})`}>
            <path d={POINTED} />
            <path d="M3 0H38" fill="none" stroke="#fff" strokeOpacity=".55" strokeWidth="1.1" />
          </g>
        ))}
      </>
    ),
  },

  // One curved branch with leaves in pairs.
  branch: {
    viewBox: '0 0 170 140',
    content: (
      <g transform="translate(12 126) rotate(-8)">
        <path d="M0 0C25-28 60-52 112-70" {...strokeProps} strokeWidth="2.4" />
        {[
          [16, -20, 0.7],
          [42, -40, 0.8],
          [70, -56, 0.75],
          [96, -66, 0.6],
        ].map(([x, y, s]) => (
          <g key={x}>
            <Leaf d={POINTED} x={x} y={y} rotate={-85} scale={s} />
            <Leaf d={POINTED} x={x} y={y} rotate={15} scale={s} />
          </g>
        ))}
        <Leaf d={POINTED} x={112} y={-70} rotate={-30} scale={0.6} />
      </g>
    ),
  },

  // Three heart-shaped peepal leaves.
  peepal: {
    viewBox: '0 0 170 150',
    content: (
      <>
        <Leaf d={PEEPAL} x={28} y={52} rotate={-50} scale={1.5} />
        <Leaf d={PEEPAL} x={92} y={30} rotate={15} scale={1.3} />
        <Leaf d={PEEPAL} x={70} y={120} rotate={-5} scale={1.4} />
      </>
    ),
  },

  // Narrow leaves fanning out from a point.
  fan: {
    viewBox: '-60 -60 120 100',
    content: (
      <>
        <path d="M0 0L0 30" {...strokeProps} strokeWidth="2.2" />
        {[-70, -35, 0, 35, 70].map((angle) => (
          <Leaf key={angle} d={NARROW} x={0} y={0} rotate={angle - 90} scale={1.15} />
        ))}
      </>
    ),
  },

  // One stretch of wavy vine with small leaves alternating along it.
  vine: {
    viewBox: '0 0 240 120',
    content: (
      <>
        <path d="M0 60C40 30 80 90 120 60S200 30 240 60" {...strokeProps} strokeWidth="2" />
        {[30, 90, 150, 210].map((x, i) => (
          <Leaf key={x} d={POINTED} x={x} y={60 + (i % 2 ? 12 : -12)} rotate={i % 2 ? 70 : -70} scale={0.6} />
        ))}
      </>
    ),
  },
}

/** A single decorative leaf drawing for a corner of a section. Purely visual. */
export default function LeafAccent({ variant, className = '' }: LeafAccentProps) {
  const { viewBox, content } = DRAWINGS[variant]

  return (
    <svg
      viewBox={viewBox}
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
      className={`pointer-events-none absolute ${className}`.trim()}
    >
      {content}
    </svg>
  )
}
