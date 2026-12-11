<script setup lang="ts">
import { tarifsIntro } from '@/data/tarifs'
import FinancementList from '@/components/tarifs/FinancementList.vue'
import ForfaitList from '@/components/tarifs/ForfaitList.vue'
import SectionTitle from '@/components/ui/SectionTitle.vue'
</script>

<template>
  <section v-reveal class="page">
    <div class="container">
      <SectionTitle title="Tarifs" :level="1" />
      <p class="lead">{{ tarifsIntro }}</p>
      <ForfaitList />
      <FinancementList />
    </div>
  </section>
</template>
