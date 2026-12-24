import { useCallback, useEffect, useState } from 'react'
import type { Theme } from '../types.ts'

export type ColorMode = 'light' | 'dark'

/** Where the visitor's light/dark choice is saved in their browser. */
export const STORAGE_KEY = 'portfolio-theme'

/** Black or white, whichever is easier to read on the given hex colour. */
function textOn(hex: string): string {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
  })
  const light = 0.2126 * r + 0.7152 * g + 0.0722 * b
  return 1.05 / (light + 0.05) >= 4.5 ? '#ffffff' : '#111111'
}

/** Puts the brick colours from data.ts onto the page as CSS variables (see index.css). */
export function applyTheme(theme: Theme) {
  const root = document.documentElement.style
  theme.bricks.forEach((colour, i) => {
    root.setProperty(`--brick-${i + 1}`, colour)
    root.setProperty(`--on-brick-${i + 1}`, textOn(colour))
  })
}

function systemMode(): ColorMode {
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

function savedMode(): ColorMode | null {
  try {
    const value = localStorage.getItem(STORAGE_KEY)
    return value === 'light' || value === 'dark' ? value : null
  } catch {
    return null
  }
}

/**
 * Light/dark mode. Starts from the visitor's saved choice, then THEME.mode,
 * then their device setting. A small script in index.html applies it before
 * the page paints, so there's no flash of the wrong colours.
 */
export function useColorMode(defaultMode: Theme['mode']) {
  const [mode, setMode] = useState<ColorMode>(() => {
    const current = document.documentElement.dataset.theme
    if (current === 'light' || current === 'dark') return current
    return savedMode() ?? (defaultMode === 'system' ? systemMode() : defaultMode)
  })

  useEffect(() => {
    document.documentElement.dataset.theme = mode
  }, [mode])

  // Follow the device setting until the visitor picks one themselves.
  useEffect(() => {
    if (defaultMode !== 'system') return
    const media = window.matchMedia('(prefers-color-scheme: dark)')
    const onChange = () => {
      if (!savedMode()) setMode(media.matches ? 'dark' : 'light')
    }
    media.addEventListener('change', onChange)
    return () => media.removeEventListener('change', onChange)
  }, [defaultMode])

  const toggle = useCallback(() => {
    setMode((m) => {
      const next = m === 'dark' ? 'light' : 'dark'
      try {
        localStorage.setItem(STORAGE_KEY, next)
      } catch {
        // Private browsing can block storage. The toggle still works for this visit.
      }
      return next
    })
  }, [])

  return { mode, toggle }
}
