// tests/components/MoodToggle.spec.js
import { describe, it, expect, beforeEach } from 'vitest';
import { mount } from '@vue/test-utils';
import { createPinia } from 'pinia';
import { useMoodStore } from '@/store/mood.js';
import MoodToggle from '@/components/MoodToggle.vue';

describe('MoodToggle Component', () => {
  beforeEach(() => {
    // Create a fresh Pinia and set it as active for each test
    const pinia = createPinia();
    // Provide the Pinia instance to the component mounting
    // (Vue Test Utils will automatically inject this Pinia into the component's context)
    global.pinia = pinia; 
  });

  it('toggles theme selection on checkbox change', async () => {
    const wrapper = mount(MoodToggle, {
      global: {
        plugins: [global.pinia]  // inject Pinia
      },
      props: { mood: 'sunny' }
    });
    const store = useMoodStore();  // Pinia store instance used in component

    const checkbox = wrapper.get('input[type="checkbox"]');
    // Initially, "sunny" should not be in activeThemes
    expect(store.activeThemes).not.toContain('sunny');

    // Simulate user checking the box
    await checkbox.setChecked(true);
    expect(store.activeThemes).toContain('sunny');

    // Simulate unchecking the box
    await checkbox.setChecked(false);
    expect(store.activeThemes).not.toContain('sunny');
  });
});
