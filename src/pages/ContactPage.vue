<script setup lang="ts">
import { contactCopy } from '@/data/contact'
import ContactAside from '@/components/contact/ContactAside.vue'
import ContactForm from '@/components/contact/ContactForm.vue'
import SectionTitle from '@/components/ui/SectionTitle.vue'
</script>

<template>
  <section v-reveal class="page">
    <div class="container">
      <SectionTitle title="Contact" :level="1" />
      <p class="lead">{{ contactCopy.lead }}</p>
      <div class="layout">
        <ContactForm />
        <ContactAside />
      </div>
    </div>
  </section>
</template>

<style scoped>
.layout {
  display: grid;
  gap: 1.25rem;
  margin-top: 1.75rem;
}

@media (min-width: 960px) {
  .layout {
    grid-template-columns: minmax(0, 1.15fr) minmax(18rem, 0.85fr);
    align-items: start;
  }
}
</style>
