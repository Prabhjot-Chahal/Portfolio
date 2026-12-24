// Toy bricks drawn in SVG at one fixed angle, like the pictures in an instruction booklet.

import { THEME } from '../data.ts'

const UNIT = 25 // width of one stud
const HEIGHT = 30 // height of one brick

type Point = [number, number]
const point = (x: number, y: number, z: number): Point => [(x - y) * 0.866 * UNIT, (x + y) * 0.5 * UNIT - z * HEIGHT]
const polygon = (points: Point[]) => points.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ')

type BrickProps = { x: number; y: number; z: number; w: number; d: number; className?: string; colour?: string }

function Brick({ x, y, z, w, d, className = '', colour }: BrickProps) {
  const p = (a: number, b: number, c: number) => point(x + a, y + b, z + c)
  const studs = Array.from({ length: w * d }, (_, i) => p((i % w) + 0.5, Math.floor(i / w) + 0.5, 1))
  return (
    <g className={`brick ${className}`} style={colour ? { ['--brick' as string]: colour } : undefined}>
      <polygon className="brick-left" points={polygon([p(0, d, 0), p(w, d, 0), p(w, d, 1), p(0, d, 1)])} />
      <polygon className="brick-right" points={polygon([p(w, 0, 0), p(w, d, 0), p(w, d, 1), p(w, 0, 1)])} />
      <polygon className="brick-top" points={polygon([p(0, 0, 1), p(w, 0, 1), p(w, d, 1), p(0, d, 1)])} />
      {studs.map(([sx, sy]) => (
        <g key={`${sx}-${sy}`}>
          <path className="brick-left" d={`M${sx - 10} ${sy}v-7h20v7a10 5.8 0 0 1-20 0z`} />
          <ellipse className="brick-top" cx={sx} cy={sy - 7} rx={10} ry={5.8} />
        </g>
      ))}
    </g>
  )
}

export const brickColour = (step: number) => `var(--brick-${((step - 1) % THEME.bricks.length) + 1})`
export const onBrickColour = (step: number) => `var(--on-brick-${((step - 1) % THEME.bricks.length) + 1})`

type StackProps = {
  /** How many bricks are on the base. */
  count: number
  /** The brick shown in colour. The others look already built. */
  active: number
  /** Show an empty brick waiting to be added. */
  next?: boolean
  className?: string
}

/** A stack of bricks on a base plate, one brick per step. Decorative: the text beside it says the same thing. */
export function BrickStack({ count, active, next = false, className = '' }: StackProps) {
  const top = -(count + (next ? 2.2 : 0)) * HEIGHT + (count + (next ? 1 : 0) === 1 ? 6 : 12)
  return (
    <svg className={`stack ${className}`} viewBox={`-92 ${top} 228 ${160 - top}`} aria-hidden="true" focusable="false">
      <Brick x={0} y={0} z={-1} w={6} d={4} className="is-base" />
      {Array.from({ length: count }, (_, i) => (
        <Brick
          key={i}
          x={i % 2 ? 2 : 0}
          y={2}
          z={i}
          w={4}
          d={2}
          className={i + 1 === active ? 'is-active' : 'is-built'}
          colour={brickColour(i + 1)}
        />
      ))}
      {next && (
        <g className="next-brick">
          <Brick x={count % 2 ? 2 : 0} y={2} z={count + 1.2} w={4} d={2} className="is-next" />
        </g>
      )}
    </svg>
  )
}

/** One small red brick, used as the logo. */
export function BrickLogo() {
  return (
    <svg className="logo" viewBox="-46 -42 92 96" aria-hidden="true" focusable="false">
      <Brick x={0} y={0} z={0} w={2} d={2} className="is-active" colour="var(--brick-4)" />
    </svg>
  )
}
