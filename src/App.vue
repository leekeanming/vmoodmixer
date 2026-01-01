<!-- src/App.vue -->
<template>
  <FancyBackground />
  <!-- Use a data-theme attribute for base theme context (optional; see dynamic theming) -->
  <div id="app" :data-theme="baseTheme">
    <h1>Mood Mixer</h1>
    <!-- Mood toggles for each theme option -->
    <div class="toggles">
      <MoodToggle v-for="mood in moods" :key="mood" :mood="mood" />
    </div>
    <!-- Slider to blend the selected themes -->
    <MoodSlider />

     <!-- Comment Input -->
    <textarea
    class="commentBox"
    v-model="commentDraft"
    placeholder="Write a comment…"
    rows="3" />
    <button class="btn" @click="saveComment">Save</button>

    <PreviewText />
  </div>
</template>

<script setup>
  import { computed, ref } from 'vue';
  import { useMoodStore } from '@/store/mood.js';
  import MoodToggle from '@/componentsSource/MoodToggle.vue';
  import MoodSlider from '@/componentsSource/MoodSlider.vue';
  import PreviewText from '@/componentsSource/PreviewText.vue';
  import FancyBackground from './componentsSource/FancyBackground.vue'

  // Define available mood themes (could also be derived from composable or store)
  const moods = ['sunny', 'stormy', 'calm'];

  // Get store state to possibly apply a base theme attribute
  const moodStore = useMoodStore();
  const baseTheme = computed(() => {
    // If one theme selected and slider is at extreme, we might reflect that in data-theme
    // (For pure blending, baseTheme could default to "calm" or just empty)
    return moodStore.activeThemes.length === 1 ? moodStore.activeThemes[0] : '';
  });

  const commentDraft = ref("");

  function saveComment() {
    moodStore.setComment(commentDraft.value);
  }
</script>

<style>
  #app {
  /* Use CSS variables for theming the background and text */
  background-color: transparent;
  color: var(--text-color);
  min-height: 100vh;
  padding: 2rem;
  transition: background-color 0.3s ease, color 0.3s ease;
  }
  h1 {
    text-align: center;
    margin-bottom: 1rem;
    color: var(--primary-color);
  }
  .toggles {
    display: flex;
    justify-content: center;
    gap: 1rem;
    margin-bottom: 1rem;
  }
  .commentBox {
  width: min(900px, 90%);
  margin: 12px auto 8px;
  display: block;
  padding: 12px;
  border-radius: 10px;
  border: 2px solid var(--primary-color);
  font-family: inherit;
  }
  .btn {
  display: block;
  margin: 0 auto 16px;
  padding: 10px 14px;
  border-radius: 10px;
  border: 0;
  cursor: pointer;
  background: var(--primary-color);
  color: white;
  }
</style>