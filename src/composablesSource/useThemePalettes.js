// src/composables/useThemePalettes.js
import { computed, watchEffect } from 'vue';
import { useMoodStore } from '@/store/mood.js';

// Define base palettes for each theme (as RGB for easy blending)
const themePalettes = {
  sunny: {
    background: [255, 245, 196], // #fff5c4
    text: [83, 63, 3],          // #533f03
    primary: [255, 180, 0]      // #ffb400
  },
  stormy: {
    background: [47, 50, 68],   // #2f3244
    text: [236, 239, 244],     // #eceff4
    primary: [82, 108, 170]    // #526caa
  },
  calm: {
    background: [215, 240, 245], // #d7f0f5
    text: [8, 59, 76],         // #083B4C
    primary: [69, 184, 216]    // #45b8d8
  }
};

/**
 * Linear blend between two colors (RGB arrays) by a given fraction.
 * @param {number[]} colorA - RGB array of first color
 * @param {number[]} colorB - RGB array of second color
 * @param {number} t - blend ratio (0 = all A, 1 = all B)
 * @returns {string} CSS color string in rgb(r,g,b) format
 */
function blendColor(colorA, colorB, t) {
  const r = Math.round(colorA[0] * (1 - t) + colorB[0] * t);
  const g = Math.round(colorA[1] * (1 - t) + colorB[1] * t);
  const b = Math.round(colorA[2] * (1 - t) + colorB[2] * t);
  return `rgb(${r},${g},${b})`;
}

export function useThemePalettes() {
  const moodStore = useMoodStore();

  // Compute the currently blended palette as an object of CSS color values
  const currentPalette = computed(() => {
    const themes = moodStore.activeThemes;
    const t = moodStore.mixRatio / 100; // 0 to 1
    let result = {};

    if (themes.length === 0) {
      // No theme selected: use default (calm) as fallback
      result = { 
        background: `rgb(${themePalettes.calm.background.join(',')})`,
        text: `rgb(${themePalettes.calm.text.join(',')})`,
        primary: `rgb(${themePalettes.calm.primary.join(',')})`
      };
    } else if (themes.length === 1) {
      // Single theme selected: use its palette directly
      const palette = themePalettes[themes[0]];
      result = {
        background: `rgb(${palette.background.join(',')})`,
        text: `rgb(${palette.text.join(',')})`,
        primary: `rgb(${palette.primary.join(',')})`
      };
    } else {
      // Two or more themes selected: blend the first two for simplicity
      const [first, second] = themes;
      const paletteA = themePalettes[first] || {};
      const paletteB = themePalettes[second] || {};
      // Blend each color channel of relevant properties
      result = {
        background: blendColor(paletteA.background, paletteB.background, t),
        text:      blendColor(paletteA.text, paletteB.text, t),
        primary:   blendColor(paletteA.primary, paletteB.primary, t)
      };
      // (If more than 2 themes are active, this could be extended to average multiple palettes)
    }
    return result;
  });

  // Apply the computed palette to CSS variables whenever it changes
  watchEffect(() => {
    const palette = currentPalette.value;
    for (const [name, color] of Object.entries(palette)) {
      document.documentElement.style.setProperty(`--${name}-color`, color);
    }
  });

  return { currentPalette };
}
