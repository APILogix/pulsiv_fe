import * as React from "react"
import { Switch as SwitchPrimitive } from "radix-ui"

import { cn } from "@/lib/utils"

function Switch({
  className,
  size = "default",
  ...props
}: React.ComponentProps<typeof SwitchPrimitive.Root> & {
  size?: "sm" | "default"
}) {
  return (
    <SwitchPrimitive.Root
      data-slot="switch"
      data-size={size}
      className={cn(
        // Only the properties that change: colour for state, scale for press.
        "peer group/switch relative inline-flex shrink-0 cursor-pointer items-center rounded-full border border-transparent outline-none transition-[background-color,border-color,scale] duration-200 ease-out motion-reduce:transition-colors",
        "focus-visible:ring-2 focus-visible:ring-[var(--brand)] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50",
        "border-[var(--border2)] bg-[var(--bg2)] data-[state=checked]:border-[var(--brand)] data-[state=checked]:bg-[var(--brand)]",
        "data-[size=default]:h-7 data-[size=default]:w-12 data-[size=sm]:h-5 data-[size=sm]:w-9",
        "active:scale-[0.96]",
        className
      )}
      {...props}
    >
      <SwitchPrimitive.Thumb
        data-slot="switch-thumb"
        className={cn(
          "pointer-events-none block rounded-full ring-0 transition-[translate,scale,background-color,box-shadow] duration-250 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-colors",
          "bg-[var(--text2)] data-[state=checked]:bg-[var(--brand-fg)]",
          "group-data-[size=default]/switch:size-6 group-data-[size=sm]/switch:size-4",
          "group-data-[size=default]/switch:data-[state=checked]:translate-x-[22px] group-data-[size=sm]/switch:data-[state=checked]:translate-x-4",
          "group-data-[size=default]/switch:data-[state=unchecked]:translate-x-0.5 group-data-[size=sm]/switch:data-[state=unchecked]:translate-x-0.5",
          "group-active/switch:scale-90"
        )}
      />
    </SwitchPrimitive.Root>
  )
}

export { Switch }
