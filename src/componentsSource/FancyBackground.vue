<template>
  <canvas ref="canvas" class="fancy-bg"></canvas>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue';
import { useMoodStore } from '@/store/mood.js';
import { storeToRefs } from 'pinia';

const canvas = ref(null);
const moodStore = useMoodStore();
const { activeThemes, mixRatio } = storeToRefs(moodStore);
let ctx = null;
let animationFrameId;

onMounted(() => {
  ctx = canvas.value.getContext('2d');
  canvas.value.width = window.innerWidth;
  canvas.value.height = window.innerHeight;
  // Basic animation loop
  const draw = () => {
    // Get current blended colors from store or composable
    const themes = activeThemes.value;
    // if none selected, fallback to calm
    const selected = themes.length ? themes : ['calm'];

    // get hex background colors
    const hexColors = selected.map(t => getThemeHex(t, 'background'));

    // mix 1/2/3 colors using screen blending
    const mixedCss = screenBlendMany(hexColors); // returns "rgb(r,g,b)"

    // slider controls strength (0 = calm, 100 = full mixed)
    const strength = mixRatio.value / 100;
    const baseHex = 
      selected.length === 1
        ? getThemeHex(selected[0], "background")
        : getThemeHex("calm", "background");

    // draw base
    ctx.globalAlpha = 1;
    ctx.fillStyle = baseHex;
    ctx.fillRect(0, 0, canvas.value.width, canvas.value.height);

    // overlay mixed (slider controls strength)
    if (selected.length > 1) {
      ctx.globalAlpha = strength;
      ctx.fillStyle = mixedCss;
      ctx.fillRect(0, 0, canvas.value.width, canvas.value.height);
      ctx.globalAlpha = 1;
    }

    animationFrameId = requestAnimationFrame(draw);
  };
  draw();
});

// Utility to get a theme's background color in hex (from our palettes definition)
function getThemeHex(themeName, key) {
  // e.g., from themePalettes or a similar hex map
  // For brevity, assume we have a mapping from theme to hex colors:
  const hexPalettes = {
    sunny: { background: '#fff5c4' },
    stormy: { background: '#2f3244' },
    calm: { background: '#d7f0f5' }
  };
  return (hexPalettes[themeName] && hexPalettes[themeName][key]) || '#000000';
}
/*function blendHexColors(hexA, hexB, t) {
  // convert hex to RGB ints
  const a = hexA.replace('#','');
  const b = hexB.replace('#','');
  const r = Math.round(
    parseInt(a.substring(0,2),16) * (1-t) + parseInt(b.substring(0,2),16) * t
  );
  const g = Math.round(
    parseInt(a.substring(2,4),16) * (1-t) + parseInt(b.substring(2,4),16) * t
  );
  const bVal = Math.round(
    parseInt(a.substring(4,6),16) * (1-t) + parseInt(b.substring(4,6),16) * t
  );
  return `rgb(${r},${g},${bVal})`;
}*/
function hexToRgb(hex) {
  const h = hex.replace('#', '');
  return {
    r: parseInt(h.slice(0, 2), 16),
    g: parseInt(h.slice(2, 4), 16),
    b: parseInt(h.slice(4, 6), 16),
  };
}
function rgbToCss({ r, g, b }) {
  return `rgb(${r},${g},${b})`;
}
// Screen blend channel: result = 255 - (255-a)*(255-b)/255
function screen2(a, b) {
  return {
    r: 255 - Math.round(((255 - a.r) * (255 - b.r)) / 255),
    g: 255 - Math.round(((255 - a.g) * (255 - b.g)) / 255),
    b: 255 - Math.round(((255 - a.b) * (255 - b.b)) / 255),
  };
}
// Mix MANY colors using screen blending (2 or 3 moods)
function screenBlendMany(hexColors) {
  let out = hexToRgb(hexColors[0]);
  for (let i = 1; i < hexColors.length; i++) {
    out = screen2(out, hexToRgb(hexColors[i]));
  }
  return rgbToCss(out);
}


onBeforeUnmount(() => {
  cancelAnimationFrame(animationFrameId);
});
</script>

<style>
.fancy-bg {
  position: fixed;
  inset: 0;
  width: 100vw;
  height: 100vh;
  z-index: -1;      /* behind other content */
  pointer-events: none;
}
</style>