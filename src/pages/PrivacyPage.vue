<script setup>
import PageHeader from '@/components/ui/PageHeader.vue'
import { useMeta } from '@/composables/useMeta'
import { contactInfo } from '@/data/site'
useMeta({ title: 'Privacy Policy', description: 'How MENYA collects, uses and protects your information.' })

const updated = 'June 2026'
</script>

<template>
  <div>
    <PageHeader eyebrow="Legal" title="Privacy Policy" :subtitle="`Last updated: ${updated}`" />
    <section class="container-page py-12 lg:py-16">
      <div class="prose-menya mx-auto max-w-3xl space-y-8 text-ink-600 dark:text-ink-300">
        <div>
          <h2 class="font-display text-xl font-bold text-ink-900 dark:text-white">1. Introduction</h2>
          <p class="mt-2">MENYA (“we”, “us”) is a free educational platform for Rwandan learners. This policy explains what information we collect and how we use it. By using MENYA you agree to this policy.</p>
        </div>
        <div>
          <h2 class="font-display text-xl font-bold text-ink-900 dark:text-white">2. Information we collect</h2>
          <ul class="mt-2 list-disc space-y-1 pl-6">
            <li><strong>Account data:</strong> your name, email address and a securely hashed password when you sign up.</li>
            <li><strong>Activity data:</strong> your bookmarks, download history and exercise scores, used to power your dashboard.</li>
            <li><strong>Technical data:</strong> basic information needed to operate the service securely.</li>
          </ul>
        </div>
        <div>
          <h2 class="font-display text-xl font-bold text-ink-900 dark:text-white">3. How we use your information</h2>
          <p class="mt-2">We use your information only to provide and improve the service: to authenticate you, save your bookmarks and progress, and notify you about new resources. We do not sell your personal data.</p>
        </div>
        <div>
          <h2 class="font-display text-xl font-bold text-ink-900 dark:text-white">4. Cookies & local storage</h2>
          <p class="mt-2">We use your browser’s local storage to keep you signed in (the “remember me” option) and to remember your theme and language preferences. These are essential to the service’s functionality.</p>
        </div>
        <div>
          <h2 class="font-display text-xl font-bold text-ink-900 dark:text-white">5. Data security</h2>
          <p class="mt-2">Passwords are stored using industry-standard hashing (bcrypt). We take reasonable measures to protect your data, though no method of transmission over the internet is 100% secure.</p>
        </div>
        <div>
          <h2 class="font-display text-xl font-bold text-ink-900 dark:text-white">6. Your rights</h2>
          <p class="mt-2">You can update your profile, change your password, or permanently delete your account at any time from your dashboard settings. Deleting your account removes your personal data and bookmarks.</p>
        </div>
        <div>
          <h2 class="font-display text-xl font-bold text-ink-900 dark:text-white">7. Contact</h2>
          <p class="mt-2">Questions about this policy? Email us at <a :href="`mailto:${contactInfo.email}`" class="link-underline">{{ contactInfo.email }}</a>.</p>
        </div>
        <p class="text-sm text-ink-400">This is a template policy provided for the MENYA platform. Review it with a legal professional before public launch.</p>
      </div>
    </section>
  </div>
</template>
