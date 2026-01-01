<template>
  <div class="preview-text">
    <p v-if="comment">{{ comment }}</p>
    <p v-else class="hint">Comment…</p>
  </div>
</template>

<script setup>
  import { storeToRefs } from "pinia";
  import { useMoodStore } from "@/store/mood.js";

  const moodStore = useMoodStore();
  const { comment } = storeToRefs(moodStore);
</script>

<style scoped>
.preview-text {
  padding: 1rem;
  border-radius: 8px;
  background-color: var(--background-color);
  color: var(--text-color);
  border: 2px solid var(--primary-color);
  text-align: center;
  transition: background-color 0.3s, color 0.3s;
}

.preview {
  background: rgba(255, 255, 255, 0.92);
  border-radius: 12px;
  padding: 16px 18px;
  border: 2px solid var(--primary-color);
}

.hint {
  opacity: 0.7;
}
</style>
