// src/main.js
import { createApp } from 'vue';
import { createPinia } from 'pinia';
import App from './App.vue';
import './assets/styles.css';  // import CSS variable definitions and global styles

const app = createApp(App);
app.use(createPinia());        // Install Pinia for global state management
app.mount('#app');             // Mount the app to the DOM