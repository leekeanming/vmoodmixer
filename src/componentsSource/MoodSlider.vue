<template>
  <div class="mood-slider">
    <input type="range" min="0" max="100" v-model="localValue" @input="onSlide" />
    <span class="value-label">{{ localValue }}%</span>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue';
import { useMoodStore } from '@/store/mood.js';
import { storeToRefs } from 'pinia';

const moodStore = useMoodStore();
const { mixRatio } = storeToRefs(moodStore);

// local copy of slider value to provide two-way binding (v-model) in this component
const localValue = ref(mixRatio.value);
watch(mixRatio, (newVal) => {
  localValue.value = newVal;
});

// Update store when slider moves
const onSlide = () => {
  moodStore.setMixRatio(localValue.value);
};
</script>

<style>
.mood-slider {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5em;
  margin: 1rem auto;
  max-width: 300px;
}
.mood-slider input[type="range"] {
  width: 100%;
}
.value-label {
  font-size: 0.9em;
  width: 3ch;
  text-align: right;
}
</style>
