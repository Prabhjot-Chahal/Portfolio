import { brickColour, onBrickColour } from './Bricks.tsx'

type PartsProps = { items: string[]; label: string; step: number }

/** Skills and tools, each one printed on the front of a brick. */
export function Parts({ items, label, step }: PartsProps) {
  if (items.length === 0) return null
  return (
    <ul
      className="parts"
      aria-label={label}
      style={{ ['--brick' as string]: brickColour(step), ['--on-brick' as string]: onBrickColour(step) }}
    >
      {items.map((item) => (
        <li key={item} className="part">
          {item}
        </li>
      ))}
    </ul>
  )
}
