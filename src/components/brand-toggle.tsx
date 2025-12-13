import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useTheme } from "@/app/theme-context";
import { useMemo } from "react";
import { Check } from "lucide-react";

export const BRANDS = [
  { key: "yellow", label: "Amarelo", swatch: "bg-yellow-500" },
  { key: "blue", label: "Azul", swatch: "bg-blue-500" },
  { key: "green", label: "Verde", swatch: "bg-green-500" },
  { key: "white", label: "Branco", swatch: "bg-white border" },
  { key: "orange", label: "Laranja", swatch: "bg-orange-500" },
  { key: "red", label: "Vermelho", swatch: "bg-red-500" },
  { key: "pink", label: "Rosa", swatch: "bg-pink-500" },
  { key: "violet", label: "Violeta", swatch: "bg-violet-500" },
] as const;

export type Brand = (typeof BRANDS)[number]["key"];

export function BrandToggle() {
  const { brand, setBrand } = useTheme();

  const current = useMemo(() => BRANDS.find((b) => b.key === brand), [brand]);

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="outline"
          className="gap-2"
          aria-label={`Cor primária: ${current?.label ?? brand}`}
        >
          <span
            className="inline-block h-3 w-3 rounded-full border bg-primary"
            aria-hidden
          />
          <span className="text-xs">{current?.label ?? brand}</span>
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end" className="w-44">
        <DropdownMenuLabel>Cor primária</DropdownMenuLabel>

        {BRANDS.map((b) => {
          const selected = b.key === brand;
          return (
            <DropdownMenuItem
              key={b.key}
              onClick={() => setBrand(b.key as Brand)}
              className="flex items-center gap-2"
              aria-checked={selected}
              role="menuitemradio"
            >
              <span className={`h-3 w-3 rounded-full border ${b.swatch}`} />
              <span className="text-sm flex-1">{b.label}</span>
              {selected && <Check className="h-4 w-4 opacity-80" />}
            </DropdownMenuItem>
          );
        })}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
