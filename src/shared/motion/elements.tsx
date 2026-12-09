import { createElement, forwardRef, type ElementType } from 'react';
import { motion as baseMotion, m as baseLazyMotion, useReducedMotion } from 'framer-motion';
import { presentationProps } from './policy';

// Stable, module-level wrappers retain Framer's presence, refs and callbacks.
// Both eager and LazyMotion elements share the same motion/accessibility rules.
const tags = ['div', 'span', 'button', 'aside', 'section', 'article', 'p', 'h1', 'h2', 'h3', 'li', 'ul', 'svg', 'g', 'path', 'line', 'circle', 'rect'] as const;
function elements(factory: typeof baseMotion): typeof baseMotion {
  return Object.fromEntries(tags.map(tag => {
    const Base = factory[tag] as ElementType;
    const Element = forwardRef<unknown, Record<string, unknown>>(function ProductMotionElement(props, ref) {
      const reduced = useReducedMotion() === true;
      return createElement(Base, { ...presentationProps(props, reduced), ref });
    });
    Element.displayName = `ProductMotion.${tag}`;
    return [tag, Element];
  })) as unknown as typeof baseMotion;
}
export const motion: typeof baseMotion = elements(baseMotion);
export const m: typeof baseMotion = elements(baseLazyMotion);
