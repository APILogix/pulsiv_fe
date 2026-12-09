/** Presentation policy. Never changes events, children, or application state. */
const TARGET_KEYS = new Set(['opacity', 'x', 'y', 'z', 'scale', 'scaleX', 'scaleY', 'rotate', 'rotateX', 'rotateY', 'skew', 'skewX', 'skewY', 'transform', 'transformOrigin']);
const ENTER = [0.22, 1, 0.36, 1];
const EXIT = [0.4, 0, 1, 1];
const record = (value: unknown): value is Record<string, unknown> => !!value && typeof value === 'object' && !Array.isArray(value);

export function presentationTransition(value: unknown, reduced: boolean, exit = false): Record<string, unknown> {
  const source = record(value) ? value : {};
  return {
    type: 'tween',
    duration: reduced ? 0 : Math.min(0.25, Math.max(0.12, typeof source.duration === 'number' ? source.duration : 0.2)),
    ease: exit ? EXIT : ENTER,
    delay: 0,
    repeat: 0,
    staggerChildren: 0,
    delayChildren: 0,
  };
}

export function presentationTarget(value: unknown, reduced: boolean, exit = false): unknown {
  if (!record(value)) return value;
  return Object.fromEntries(Object.entries(value).flatMap(([key, target]) => {
    if (key === 'transition') return [[key, presentationTransition(target, reduced, exit)]];
    if (!TARGET_KEYS.has(key)) return [];
    return [[key, Array.isArray(target) ? target[target.length - 1] : target]];
  }));
}

export function presentationProps(props: Record<string, unknown>, reduced: boolean): Record<string, unknown> {
  const result: Record<string, unknown> = { ...props, transition: presentationTransition(props.transition, reduced) };
  for (const key of ['initial', 'animate', 'exit', 'whileHover', 'whileTap', 'whileFocus', 'whileInView']) {
    result[key] = presentationTarget(props[key], reduced, key === 'exit');
  }
  if (record(result.exit)) result.exit = { ...result.exit, transition: presentationTransition(result.exit.transition, reduced, true) };
  if (record(props.variants)) {
    result.variants = Object.fromEntries(Object.entries(props.variants).map(([key, value]) => [key, presentationTarget(value, reduced, key === 'exit')]));
  }
  if (reduced) {
    result.initial = false;
    result.layout = false;
    result.layoutId = undefined;
    for (const key of ['whileHover', 'whileTap', 'whileFocus', 'whileInView']) result[key] = undefined;
  }
  return result;
}
