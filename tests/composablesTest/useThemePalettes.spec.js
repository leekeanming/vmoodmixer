// tests/composables/useThemePalettes.spec.js
import { describe, it, expect } from 'vitest';
import { /* possibly import blendColor if exported */ } from '@/composables/useThemePalettes.js';

describe('Color blending utility', () => {
  it('blends two colors evenly (50/50 mix)', () => {
    // Example: blend pure red and pure blue at 50% should yield purple
    const red = [255, 0, 0];
    const blue = [0, 0, 255];
    // Assuming we have access to blendColor function:
    const result = /* blendColor */ (
      red, blue, 0.5
    );
    // The expected result is rgb(127,0,127) or rgb(128,0,128) depending on rounding.
    // If using the blendColor from our composable (which rounds to nearest int):
    expect(result).toBe('rgb(128,0,128)');
  });

  it('returns the first color when ratio=0 and second when ratio=1', () => {
    const red = [255, 0, 0];
    const blue = [0, 0, 255];
    expect(/* blendColor */(red, blue, 0)).toBe('rgb(255,0,0)');   // all red
    expect(/* blendColor */(red, blue, 1)).toBe('rgb(0,0,255)');   // all blue
  });
});
