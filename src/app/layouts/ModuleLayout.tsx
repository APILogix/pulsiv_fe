import { useRef } from "react";
import { Outlet } from "react-router";

import { RouteBoundary } from "@/shared/motion/LoadingBoundary";
import { useScrollRestoration } from "@/shared/motion/scroll";

/**
 * Full-width, full-height module shell. This is the single scroll container for
 * "dashboard" style pages. List pages use the FillPage shell to pin their header
 * and scroll only their table body (see src/shared/observe/primitives.tsx).
 *
 * Two things happen here beyond layout:
 *  - `useScrollRestoration` resets this container to the top on a forward
 *    navigation and restores the previous offset on back. Without it, moving
 *    between pages inside one module inherited the previous page's scrollTop,
 *    which is the "page opened halfway down" jump.
 *  - the page-level `RouteBoundary` owns the page's single skeleton: it covers
 *    the chunk wait and the first-data wait with the same element, then
 *    crossfades to the page. Cached pages render with no skeleton at all.
 */
export function ModuleLayout() {
  const scrollRef = useRef<HTMLDivElement>(null);
  useScrollRestoration(scrollRef);

  return (
    <div ref={scrollRef} className="scroll-region h-full w-full overflow-y-auto sidebar-scroll">
      <div className="page-canvas mx-auto min-w-0 w-full max-w-[var(--data-rail)] px-4 py-6 md:px-6 xl:px-8">
        <RouteBoundary scope="page">
          <Outlet />
        </RouteBoundary>
      </div>
    </div>
  );
}
