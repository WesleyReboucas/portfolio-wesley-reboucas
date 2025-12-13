import * as React from 'react'

export type Palette =
  | 'default'
  | 'rose'
  | 'orange'
  | 'green'
  | 'blue'
  | 'yellow'
  | 'violet'

type PaletteProviderProps = {
  children: React.ReactNode
  defaultPalette?: Palette
  storageKey?: string
}

type PaletteState = {
  palette: Palette
  setPalette: (p: Palette) => void
}

const PaletteContext = React.createContext<PaletteState | undefined>(undefined)

export function PaletteProvider({
  children,
  defaultPalette = 'base',
  storageKey = 'vite-ui-palette',
}: PaletteProviderProps) {
  const [palette, setPaletteState] = React.useState<Palette>(() => {
    try {
      return (localStorage.getItem(storageKey) as Palette) || defaultPalette
    } catch {
      return defaultPalette
    }
  })

  React.useEffect(() => {
    const root = document.documentElement
    if (palette === 'base') {
      // “base” = sem atributo => usa sua paleta padrão do :root
      root.removeAttribute('data-palette')
    } else {
      root.setAttribute('data-palette', palette)
    }
    try {
      localStorage.setItem(storageKey, palette)
    } catch {}
  }, [palette, storageKey])

  const value = React.useMemo(
    () => ({ palette, setPalette: setPaletteState }),
    [palette]
  )

  return (
    <PaletteContext.Provider value={value}>{children}</PaletteContext.Provider>
  )
}

export function usePalette() {
  const ctx = React.useContext(PaletteContext)
  if (!ctx) throw new Error('usePalette must be used within a PaletteProvider')
  return ctx
}
