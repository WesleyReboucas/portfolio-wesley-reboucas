"use client";

import * as React from "react";

import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Label } from "./ui/label";

export type MultiSelectOption = {
  id: number;
  label: string;
  meta?: string; // texto pequeno à direita (ex.: Receita/Despesa)
  groupLabel?: string; // nome do grupo (ex.: "Categorias pai", "Subcategorias (filhas)")
};

export type MultiSelectPopoverProps = {
  options: MultiSelectOption[];
  value: number[];
  onChange: (next: number[]) => void;

  placeholder?: string;
  searchPlaceholder?: string;
  emptyText?: string;
  clearText?: string;

  disabled?: boolean;
  maxPreview?: number;

  className?: string; // className do botão
  contentClassName?: string; // className do popover
};

export function MultiSelectPopover({
  options,
  value,
  onChange,
  placeholder = "Selecione...",
  searchPlaceholder = "Buscar...",
  emptyText = "Nenhuma opção encontrada.",
  clearText = "Limpar",
  disabled,
  maxPreview = 2,
  className,
  contentClassName,
}: MultiSelectPopoverProps) {
  const [open, setOpen] = React.useState(false);

  const selectedOptions = React.useMemo(() => {
    const optionsById = new Map(options.map((option) => [option.id, option]));
    return value
      .map((id) => optionsById.get(id))
      .filter(Boolean) as MultiSelectOption[];
  }, [options, value]);

  const triggerLabel =
    selectedOptions.length === 0
      ? placeholder
      : selectedOptions.length <= maxPreview
      ? selectedOptions.map((option) => option.label).join(", ")
      : `${selectedOptions
          .slice(0, maxPreview)
          .map((option) => option.label)
          .join(", ")} +${selectedOptions.length - maxPreview}`;

  function toggle(optionId: number) {
    if (value.includes(optionId)) {
      onChange(value.filter((currentId) => currentId !== optionId));
    } else {
      onChange([...value, optionId]);
    }
  }

  function clearAll() {
    onChange([]);
  }

  const hasGroups = options.some((option) => option.groupLabel);

  const groupedOptions = React.useMemo(() => {
    if (!hasGroups) {
      return null;
    }

    const map = new Map<string, MultiSelectOption[]>();

    for (const option of options) {
      const groupLabel = option.groupLabel ?? "Outros";
      const existing = map.get(groupLabel) ?? [];
      existing.push(option);
      map.set(groupLabel, existing);
    }

    return Array.from(map.entries()); // [ [groupLabel, options[]], ... ]
  }, [hasGroups, options]);

  return (
    <div className="grid gap-2">
      <Label>{placeholder}</Label>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button
            type="button"
            variant="outline"
            className={cn("justify-between w-full", className)}
            disabled={disabled}
          >
            <span className="truncate">{triggerLabel}</span>
          </Button>
        </PopoverTrigger>

        <PopoverContent
          className={cn("p-0 w-[320px]", contentClassName)}
          align="start"
        >
          <Command>
            <CommandInput placeholder={searchPlaceholder} />
            <CommandList>
              <CommandEmpty>{emptyText}</CommandEmpty>

              {hasGroups && groupedOptions ? (
                groupedOptions.map(([groupLabel, groupOptions]) => (
                  <CommandGroup key={groupLabel} heading={groupLabel}>
                    {groupOptions.map((option) => {
                      const checked = value.includes(option.id);
                      return (
                        <CommandItem
                          key={option.id}
                          onSelect={() => toggle(option.id)}
                          className="flex items-center gap-2"
                        >
                          <Checkbox checked={checked} />
                          <span className="flex-1 truncate text-sm">
                            {option.label}
                          </span>
                          {option.meta && (
                            <span className="text-[11px] text-muted-foreground">
                              {option.meta}
                            </span>
                          )}
                        </CommandItem>
                      );
                    })}
                  </CommandGroup>
                ))
              ) : (
                <CommandGroup>
                  {options.map((option) => {
                    const checked = value.includes(option.id);
                    return (
                      <CommandItem
                        key={option.id}
                        onSelect={() => toggle(option.id)}
                        className="flex items-center gap-2"
                      >
                        <Checkbox checked={checked} />
                        <span className="flex-1 truncate text-sm">
                          {option.label}
                        </span>
                        {option.meta && (
                          <span className="text-[11px] text-muted-foreground">
                            {option.meta}
                          </span>
                        )}
                      </CommandItem>
                    );
                  })}
                </CommandGroup>
              )}
            </CommandList>
          </Command>

          {value.length > 0 && (
            <div className="border-t p-2">
              <Button
                type="button"
                variant="ghost"
                size="sm"
                className="w-full"
                onClick={clearAll}
              >
                {clearText}
              </Button>
            </div>
          )}
        </PopoverContent>
      </Popover>
    </div>
  );
}

export default MultiSelectPopover;
