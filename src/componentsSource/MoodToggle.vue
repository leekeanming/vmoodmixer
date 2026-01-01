<template>
  <label class="mood-toggle">
    <input type="checkbox" :value="mood" :checked="isChecked" @change="onChange" />
    {{ mood.charAt(0).toUpperCase() + mood.slice(1) }}
  </label>
</template>

<script setup>
import { computed } from 'vue';
import { useMoodStore } from '@/store/mood.js';
import { storeToRefs } from 'pinia';

const props = defineProps({
  mood: { type: String, required: true }
});

const moodStore = useMoodStore();
const { activeThemes } = storeToRefs(moodStore);

// Determine if this mood is currently active (checked)
const isChecked = computed(() => activeThemes.value.includes(props.mood));

// Toggle the theme in store when checkbox changes
const onChange = () => {
  moodStore.toggleTheme(props.mood);
};
</script>

<style>
.mood-toggle {
  font-weight: 500;
  cursor: pointer;
  user-select: none;
}
.mood-toggle input {
  margin-right: 0.4em;
  accent-color: var(--primary-color); /* checkbox color using theme's primary color */
}
</style>
