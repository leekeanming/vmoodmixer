// src/store/mood.js
import { defineStore } from 'pinia';
import { ref } from 'vue';

export const useMoodStore = defineStore('mood', () => {
  // State: activeThemes and mixRatio (slider percentage)
  const activeThemes = ref([]);    // array of active mood names (strings)
  const mixRatio = ref(50);        // slider value (0-100)
  const comment = ref("");         // setting comment
  
  // Action: toggle a theme in the activeThemes list
  function toggleTheme(theme) {
    const idx = activeThemes.value.indexOf(theme);
    if (idx >= 0) {
      activeThemes.value.splice(idx, 1);
    } else {
      activeThemes.value.push(theme);
    }
  }
  // Action: set the mix ratio (from slider)
  function setMixRatio(val) {
    mixRatio.value = val;
  }

  // Set Comment
  function setComment(text) {
    comment.value = text;
  }

  return { activeThemes, mixRatio, comment, toggleTheme, setMixRatio, setComment };
});
