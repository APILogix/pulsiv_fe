import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const css = readFileSync('src/styles/design-tokens.css', 'utf8');
function palette(mode: string) {
  const block = css.match(new RegExp(':root\\[data-theme="' + mode + '"\\] \\{([\\s\\S]*?)\\}'))![1];
  return Object.fromEntries([...block.matchAll(/--([\w-]+):\s*(#[\da-f]{6})/g)].map(match => [match[1], match[2]]));
}
function luminance(hex: string) {
  return hex.slice(1).match(/../g)!.map(value => parseInt(value, 16) / 255)
    .map(value => value <= .04045 ? value / 12.92 : ((value + .055) / 1.055) ** 2.4)
    .reduce((sum, value, i) => sum + value * [.2126, .7152, .0722][i], 0);
}
function ratio(foreground: string, background: string) {
  const values = [luminance(foreground), luminance(background)].sort((a, b) => b - a);
  return (values[0] + .05) / (values[1] + .05);
}
describe.each(['light', 'dark'])('%s theme contrast contracts', mode => {
  const tokens = palette(mode);
  it('keeps all UI inks readable on each neutral surface', () => {
    for (const ink of ['text', 'text2', 'text3', 'brand', 'green', 'amber', 'red', 'ai']) {
      for (const surface of ['bg', 'bg1', 'bg2', 'bg3']) {
        expect(ratio(tokens[ink], tokens[surface]), ink + ' on ' + surface).toBeGreaterThanOrEqual(4.5);
      }
    }
  });
  it('keeps status badge text readable on its own fill', () => {
    for (const tone of ['brand', 'green', 'amber', 'red', 'ai', 'blue', 'violet']) {
      expect(ratio(tokens[tone], tokens[tone + '-bg']), tone + ' badge').toBeGreaterThanOrEqual(4.5);
    }
  });
  it('keeps primary and destructive buttons readable including hover', () => {
    for (const background of ['brand', 'brand-d']) expect(ratio(tokens['brand-fg'], tokens[background])).toBeGreaterThanOrEqual(4.5);
    for (const background of ['danger-fill', 'danger-hover']) expect(ratio(tokens['danger-fg'], tokens[background])).toBeGreaterThanOrEqual(4.5);
  });
  it('keeps generated avatar initials readable on every identity fill', () => {
    for (const tone of ['ai', 'brand', 'violet', 'red', 'amber', 'green']) expect(ratio(tokens['brand-fg'], tokens[tone]), tone + ' avatar').toBeGreaterThanOrEqual(4.5);
  });
  it('gives input boundaries and focus indicators at least 3:1 contrast', () => {
    for (const surface of ['bg', 'bg1', 'bg2']) {
      expect(ratio(tokens.border2, tokens[surface])).toBeGreaterThanOrEqual(3);
      expect(ratio(tokens.brand, tokens[surface])).toBeGreaterThanOrEqual(3);
    }
  });
});
