import { brickColour } from './Bricks.tsx'

/** Splits the text so the phrases in "highlights" can be shown in bold. */
function withHighlights(text: string, highlights: string[]) {
  const found = highlights.filter((h) => text.includes(h))
  if (found.length === 0) return text
  const escaped = found.map((h) => h.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
  return text
    .split(new RegExp(`(${escaped.join('|')})`))
    .map((part, i) => (found.includes(part) ? <strong key={i}>{part}</strong> : part))
}

type PointsProps = { items: string[]; highlights?: string[]; step: number }

/** A bulleted list with small bricks as the bullets. */
export function Points({ items, highlights = [], step }: PointsProps) {
  return (
    <ul className="points" style={{ ['--brick' as string]: brickColour(step) }}>
      {items.map((item) => (
        <li key={item}>{withHighlights(item, highlights)}</li>
      ))}
    </ul>
  )
}
