<script setup lang="ts">
import { ecole } from '@/data/ecole'
import TeamSection from '@/components/ecole/TeamSection.vue'
import ZoneSection from '@/components/ecole/ZoneSection.vue'
import FleetSection from '@/components/home/FleetSection.vue'
import SectionTitle from '@/components/ui/SectionTitle.vue'
</script>

<template>
  <div>
    <section v-reveal class="page intro">
      <div class="container">
        <SectionTitle title="L'école" :level="1" />
        <p class="lead">{{ ecole.lead }}</p>
        <p v-for="(paragraph, index) in ecole.paragraphs" :key="index">
          {{ paragraph }}
        </p>
      </div>
    </section>
    <TeamSection />
    <FleetSection />
    <ZoneSection />
  </div>
</template>

<style scoped>
.intro {
  padding-bottom: 1rem;
}

.intro p {
  max-width: 40rem;
}
</style>
