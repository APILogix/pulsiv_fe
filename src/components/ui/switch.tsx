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
        "border-transparent bg-transparent before:absolute before:inset-x-0 before:top-1/2 before:h-7 before:-translate-y-1/2 before:rounded-full before:border before:border-[var(--border2)] before:bg-[var(--bg2)] data-[state=checked]:before:bg-[var(--brand)] data-[state=checked]:before:border-[var(--brand)]",
        "h-11 w-12",
        "active:scale-[0.96]",
        className
      )}
      {...props}
    >
      <SwitchPrimitive.Thumb
        data-slot="switch-thumb"
        className={cn(
          "pointer-events-none relative block rounded-full ring-0 transition-[translate,scale,background-color,box-shadow] duration-250 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-colors",
          "bg-[var(--text2)] data-[state=checked]:bg-[var(--brand-fg)]",
          "size-6",
          "data-[state=checked]:translate-x-[22px]",
          "data-[state=unchecked]:translate-x-0.5",
          "group-active/switch:scale-90"
        )}
      />
    </SwitchPrimitive.Root>
  )
}

export { Switch }
