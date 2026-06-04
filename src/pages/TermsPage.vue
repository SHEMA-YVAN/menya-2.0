<script setup>
import PageHeader from '@/components/ui/PageHeader.vue'
import { useMeta } from '@/composables/useMeta'
import { contactInfo } from '@/data/site'
useMeta({ title: 'Terms of Use', description: 'The terms that govern your use of the MENYA platform.' })

const updated = 'June 2026'
</script>

<template>
  <div>
    <PageHeader eyebrow="Legal" title="Terms of Use" :subtitle="`Last updated: ${updated}`" />
    <section class="container-page py-12 lg:py-16">
      <div class="mx-auto max-w-3xl space-y-8 text-ink-600 dark:text-ink-300">
        <div>
          <h2 class="font-display text-xl font-bold text-ink-900 dark:text-white">1. Acceptance of terms</h2>
          <p class="mt-2">By accessing or using MENYA, you agree to be bound by these Terms of Use. If you do not agree, please do not use the platform.</p>
        </div>
        <div>
          <h2 class="font-display text-xl font-bold text-ink-900 dark:text-white">2. Use of the service</h2>
          <p class="mt-2">MENYA provides free educational resources for learning purposes. You agree to use the platform lawfully and not to misuse, disrupt, or attempt to gain unauthorised access to it.</p>
        </div>
        <div>
          <h2 class="font-display text-xl font-bold text-ink-900 dark:text-white">3. Accounts</h2>
          <p class="mt-2">You are responsible for keeping your account credentials secure and for all activity under your account. Provide accurate information when registering.</p>
        </div>
        <div>
          <h2 class="font-display text-xl font-bold text-ink-900 dark:text-white">4. Content & intellectual property</h2>
          <p class="mt-2">Educational materials are provided for personal, non-commercial learning. Curriculum content remains the property of its respective owners (such as REB). Do not redistribute materials without permission.</p>
        </div>
        <div>
          <h2 class="font-display text-xl font-bold text-ink-900 dark:text-white">5. Disclaimer</h2>
          <p class="mt-2">MENYA is provided “as is” without warranties of any kind. While we strive for accuracy, we do not guarantee that all content is error-free or always available.</p>
        </div>
        <div>
          <h2 class="font-display text-xl font-bold text-ink-900 dark:text-white">6. Changes</h2>
          <p class="mt-2">We may update these terms from time to time. Continued use after changes constitutes acceptance of the updated terms.</p>
        </div>
        <div>
          <h2 class="font-display text-xl font-bold text-ink-900 dark:text-white">7. Contact</h2>
          <p class="mt-2">For any questions, contact <a :href="`mailto:${contactInfo.email}`" class="link-underline">{{ contactInfo.email }}</a>.</p>
        </div>
        <p class="text-sm text-ink-400">This is a template provided for the MENYA platform. Review it with a legal professional before public launch.</p>
      </div>
    </section>
  </div>
</template>
