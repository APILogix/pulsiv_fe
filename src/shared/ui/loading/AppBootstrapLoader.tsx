import { AnimatePresence } from 'framer-motion';
import { motion } from '@/shared/motion/elements';
import { cn } from '@/lib/utils';
import { EASE } from '@/shared/motion/tokens';
import { LynkTraceWordmark } from '@/shared/components/LynkTraceLogo';
/** Static cold-start status; real route skeletons take over once the shell loads. */
export function AppBootstrapLoader({ message = 'Loading application' }: { message?: string }) {
 return <div className="app-bootstrap-loader fixed inset-0 z-[var(--z-overlay)] flex min-h-dvh flex-col items-center justify-center gap-6 bg-[var(--bg)] px-4 text-[var(--text)]" role="status" aria-live="polite" aria-busy="true">
   <LynkTraceWordmark size={32} subtitle="Console" />
   <p className="text-sm text-[var(--text2)]">{message}</p>
   <div className="flex w-64 max-w-full flex-col gap-3" aria-hidden="true"><div className="h-2 w-full rounded bg-[var(--bg3)]" /><div className="h-2 w-3/4 rounded bg-[var(--bg2)]" /></div>
 </div>;
}

/**
 * AppBootstrapGate — owns the handoff.
 *
 * Keeps the loader mounted for one exit animation after the app is ready, so it
 * dissolves (fade + 1.02 scale) over the freshly-mounted dashboard rather than
 * vanishing between frames.
 */
export function AppBootstrapGate({
  visible,
  message,
  className,
}: {
  visible: boolean;
  message?: string;
  className?: string;
}) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="app-bootstrap"
          className={cn("fixed inset-0 z-[120]", className)}
          initial={{ opacity: 1 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16, ease: EASE.standard }}
        >
          <AppBootstrapLoader message={message} />
        </motion.div>
      )}
    </AnimatePresence>

  );
}
