<script setup lang="ts">
import { computed, reactive, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { contactCopy } from '@/data/contact'
import { formations } from '@/data/formations'
import { sendContact, validateContact, type ContactErrors } from '@/services/contact'
import type { ContactPayload } from '@/types'
import BaseButton from '@/components/ui/BaseButton.vue'

const route = useRoute()
const draft = reactive<ContactPayload>({
  lastName: '',
  firstName: '',
  phone: '',
  email: '',
  formationSlug: '',
  message: '',
  consent: false,
})
const errors = ref<ContactErrors>({})
const status = ref<'idle' | 'sending' | 'sent' | 'error'>('idle')

const options = computed(() =>
  formations.map((item) => ({
    slug: item.slug,
    label: `${item.title} — ${item.subtitle}`,
  })),
)

const fieldOrder = [
  'lastName',
  'firstName',
  'phone',
  'email',
  'formationSlug',
  'message',
  'consent',
] as const

function describedBy(name: (typeof fieldOrder)[number]) {
  return errors.value[name] ? `${name}-error` : undefined
}

function applyFormationQuery() {
  const raw = route.query.formation
  const slug = Array.isArray(raw) ? raw[0] : raw
  if (slug && formations.some((item) => item.slug === slug)) draft.formationSlug = slug
}

watch(() => route.query.formation, applyFormationQuery, { immediate: true })

async function onSubmit() {
  errors.value = validateContact(draft)
  status.value = 'idle'
  const firstInvalid = fieldOrder.find((name) => errors.value[name])
  if (firstInvalid) {
    document.getElementById(firstInvalid)?.focus()
    return
  }
  status.value = 'sending'
  try {
    await sendContact(draft)
    status.value = 'sent'
    draft.lastName = ''
    draft.firstName = ''
    draft.phone = ''
    draft.email = ''
    draft.message = ''
    draft.consent = false
    draft.formationSlug = ''
    applyFormationQuery()
  } catch {
    status.value = 'error'
  }
}
</script>

<template>
  <form class="form" novalidate @submit.prevent="onSubmit">
    <h2>{{ contactCopy.formTitle }}</h2>
    <p v-if="status === 'sent'" class="form__status" role="status">{{ contactCopy.success }}</p>
    <p v-else-if="status === 'error'" class="form__status form__status--bad" role="alert">
      {{ contactCopy.failure }}
    </p>

    <div class="field">
      <label for="lastName">Nom</label>
      <input id="lastName" v-model="draft.lastName" name="lastName" autocomplete="family-name" :aria-invalid="Boolean(errors.lastName)" :aria-describedby="describedBy('lastName')">
      <p v-if="errors.lastName" id="lastName-error" class="field__error">{{ errors.lastName }}</p>
    </div>
    <div class="field">
      <label for="firstName">Prénom</label>
      <input id="firstName" v-model="draft.firstName" name="firstName" autocomplete="given-name" :aria-invalid="Boolean(errors.firstName)" :aria-describedby="describedBy('firstName')">
      <p v-if="errors.firstName" id="firstName-error" class="field__error">{{ errors.firstName }}</p>
    </div>
    <div class="field">
      <label for="phone">Téléphone</label>
      <input id="phone" v-model="draft.phone" name="phone" type="tel" autocomplete="tel" :aria-invalid="Boolean(errors.phone)" :aria-describedby="describedBy('phone')">
      <p v-if="errors.phone" id="phone-error" class="field__error">{{ errors.phone }}</p>
    </div>
    <div class="field">
      <label for="email">E-mail</label>
      <input id="email" v-model="draft.email" name="email" type="email" autocomplete="email" :aria-invalid="Boolean(errors.email)" :aria-describedby="describedBy('email')">
      <p v-if="errors.email" id="email-error" class="field__error">{{ errors.email }}</p>
    </div>
    <div class="field">
      <label for="formationSlug">Formation souhaitée</label>
      <select id="formationSlug" v-model="draft.formationSlug" name="formationSlug" :aria-invalid="Boolean(errors.formationSlug)" :aria-describedby="describedBy('formationSlug')">
        <option value="">{{ contactCopy.formationPlaceholder }}</option>
        <option v-for="option in options" :key="option.slug" :value="option.slug">{{ option.label }}</option>
      </select>
      <p v-if="errors.formationSlug" id="formationSlug-error" class="field__error">{{ errors.formationSlug }}</p>
    </div>
    <div class="field">
      <label for="message">Message</label>
      <textarea id="message" v-model="draft.message" name="message" rows="5" :aria-invalid="Boolean(errors.message)" :aria-describedby="describedBy('message')" />
      <p v-if="errors.message" id="message-error" class="field__error">{{ errors.message }}</p>
    </div>
    <div class="field field__check">
      <input id="consent" v-model="draft.consent" name="consent" type="checkbox" :aria-invalid="Boolean(errors.consent)" :aria-describedby="describedBy('consent')">
      <label for="consent">{{ contactCopy.consent }}</label>
      <p v-if="errors.consent" id="consent-error" class="field__error">{{ errors.consent }}</p>
    </div>
    <p class="form__note">
      <RouterLink to="/mentions-legales">{{ contactCopy.mentions }}</RouterLink>
    </p>
    <div class="form__submit">
      <BaseButton type="submit" skew :disabled="status === 'sending'">
        {{ status === 'sending' ? contactCopy.sending : contactCopy.submit }}
      </BaseButton>
    </div>
  </form>
</template>

<style scoped src="./ContactForm.css"></style>
