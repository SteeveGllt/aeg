import { createApp } from 'vue'
import { createHead } from '@unhead/vue/client'
import App from './App.vue'
import { reveal } from './directives/reveal'
import { router } from './router'
import './assets/styles/base.css'

createApp(App).use(router).use(createHead()).directive('reveal', reveal).mount('#app')
