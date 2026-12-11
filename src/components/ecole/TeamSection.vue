<script setup lang="ts">
import { User } from 'lucide-vue-next'
import { ecole, equipe } from '@/data/ecole'
import SectionTitle from '@/components/ui/SectionTitle.vue'
</script>

<template>
  <section v-reveal class="team">
    <div class="container">
      <SectionTitle :title="ecole.teamTitle" />
      <ul class="team__list">
        <li v-for="member in equipe" :key="member.id" class="team__card">
          <span class="team__icon" aria-hidden="true">
            <User :size="28" />
          </span>
          <h3>{{ member.name }}</h3>
          <p class="team__role">{{ member.role }}</p>
          <p>{{ member.bio }}</p>
        </li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
.team {
  padding: 3.25rem 0;
  background: var(--color-white);
}

.team__list {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 320px));
  gap: 1rem;
  margin: 1.75rem 0 0;
  padding: 0;
  list-style: none;
}

.team__card {
  padding: 1.15rem 1.15rem 1.3rem;
  border-radius: var(--radius);
  background: var(--color-light);
}

.team__icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 48px;
  height: 48px;
  margin-bottom: 0.85rem;
  border-radius: 12px;
  background: var(--color-primary-soft);
  color: var(--color-primary);
}

.team__card h3 {
  margin: 0;
  font-family: var(--font-title);
  font-size: 1.55rem;
  font-weight: 800;
  font-style: italic;
  line-height: 0.95;
  letter-spacing: 0.03em;
  text-transform: uppercase;
}

.team__role {
  margin: 0.4rem 0 0;
  font-weight: 700;
}

.team__card p:last-child {
  margin: 0.35rem 0 0;
}
</style>
