import { usePalette, type Palette } from './palette-provider'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

const OPTIONS: { value: Palette; label: string }[] = [
  { value: 'default', label: 'Default' },
  { value: 'rose', label: 'Rose' },
  { value: 'orange', label: 'Orange' },
  { value: 'green', label: 'Green' },
  { value: 'blue', label: 'Blue' },
  { value: 'yellow', label: 'Yellow' },
  { value: 'violet', label: 'Violet' },
]

export function PaletteSwitcher({ className }: { className?: string }) {
  const { palette, setPalette } = usePalette()

  return (
    <div className={className}>
      <Select value={palette} onValueChange={(v: Palette) => setPalette(v)}>
        <SelectTrigger className='w-[220px]'>
          <SelectValue placeholder='Escolha a paleta' />
        </SelectTrigger>
        <SelectContent>
          {OPTIONS.map((opt) => (
            <SelectItem key={opt.value} value={opt.value}>
              {opt.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  )
}
