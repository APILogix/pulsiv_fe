import { describe, expect, it } from 'vitest';
import { presentationProps, presentationTarget, presentationTransition } from './policy';

describe('product motion policy', () => {
  it('bounds duration, removes repetition and uses non-spring easing', () => {
    expect(presentationTransition({ duration: 8, type: 'spring', repeat: Infinity, delay: 2 }, false)).toMatchObject({ duration: 0.25, type: 'tween', repeat: 0, delay: 0 });
    expect(presentationTransition({ duration: 0.05 }, false).duration).toBe(0.12);
  });
  it('retains only opacity and transform targets', () => {
    expect(presentationTarget({ opacity: 1, x: 8, height: 'auto', width: 80, pathLength: 1, boxShadow: 'none' }, false)).toEqual({ opacity: 1, x: 8 });
  });
  it('disables entrances, layout and interactions for reduced motion', () => {
    const result = presentationProps({ initial: { x: 8 }, layoutId: 'tab', whileHover: { scale: 1.1 }, variants: { animate: { opacity: 1, transition: { duration: 2 } } } }, true);
    expect(result.initial).toBe(false);
    expect(result.layoutId).toBeUndefined();
    expect(result.whileHover).toBeUndefined();
    expect(result.transition).toMatchObject({ duration: 0 });
    expect(result.variants).toEqual({ animate: { opacity: 1, transition: presentationTransition({}, true) } });
  });
  it('preserves event handlers, refs, children and state labels', () => {
    const callback = () => undefined;
    expect(presentationProps({ onAnimationComplete: callback, onClick: callback, animate: 'ready', children: 'Saved' }, false)).toMatchObject({ onAnimationComplete: callback, onClick: callback, animate: 'ready', children: 'Saved' });
  });
});
