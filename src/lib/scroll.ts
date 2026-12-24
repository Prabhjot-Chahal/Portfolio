import { useEffect, useState } from 'react'

/**
 * Returns the id of the section you're reading: the last one whose top has
 * passed the upper third of the screen. Pass the ids in the order they appear.
 */
export function useActiveSection(ids: string[]) {
  const [active, setActive] = useState('')
  const key = ids.join(',')

  useEffect(() => {
    const update = () => {
      const { innerHeight, scrollY } = window
      // At the very bottom the last section counts, even if it is too short to reach the line
      const atEnd = scrollY > 0 && innerHeight + scrollY >= document.documentElement.scrollHeight - 2
      const line = atEnd ? innerHeight : innerHeight * 0.3
      let current = ''
      for (const id of key.split(',')) {
        const el = id && document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= line) current = id
      }
      setActive(current)
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [key])

  return active
}

/** True once the page has scrolled a little, so the menu bar can show its border. */
export function useScrolled(offset = 8) {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > offset)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [offset])
  return scrolled
}
