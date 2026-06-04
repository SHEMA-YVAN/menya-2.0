<script setup>
import { computed, onMounted } from 'vue'
import { RouterLink } from 'vue-router'
import {
  Bookmark, Download, Trophy, Bell, ShieldCheck, Award,
  BookOpen, FileText, Brain, ArrowRight,
} from 'lucide-vue-next'
import { useAuth } from '@/composables/useAuth'
import { useMemberData } from '@/composables/useMemberData'
import { useMeta } from '@/composables/useMeta'

useMeta({ title: 'My Dashboard' })
const { user, isAdmin } = useAuth()
const { savedCount, downloads, scores, ensureLoaded } = useMemberData()
onMounted(ensureLoaded)

const firstName = computed(() => (user.value?.name || 'Learner').split(' ')[0])
const greeting = computed(() => {
  const h = new Date().getHours()
  if (h < 12) return 'Good morning'
  if (h < 17) return 'Good afternoon'
  return 'Good evening'
})
const initials = computed(() => {
  const base = user.value?.name || user.value?.email || '?'
  return base.split(' ').map((w) => w[0]).slice(0, 2).join('').toUpperCase()
})

const privileges = computed(() => {
  const base = [
    { icon: Download, title: 'Download resources', desc: 'Unlimited free downloads of books & past papers.' },
    { icon: Bookmark, title: 'Save bookmarks', desc: 'Keep your favourite resources one click away.' },
    { icon: Trophy, title: 'Track quiz scores', desc: 'Your exercise results are saved to measure progress.' },
    { icon: Bell, title: 'Get notified', desc: 'Be first to know when new content is added.' },
  ]
  if (isAdmin.value) base.push({ icon: ShieldCheck, title: 'Admin access', desc: 'Manage all platform content and users.' })
  return base
})

const quick = [
  { name: 'Books', to: '/dashboard/books', icon: BookOpen, accent: 'brand' },
  { name: 'Past Papers', to: '/dashboard/papers', icon: FileText, accent: 'accent' },
  { name: 'Exercises', to: '/dashboard/exercises', icon: Brain, accent: 'gold' },
]
const accentMap = {
  brand: 'bg-brand-50 text-brand-600 dark:bg-brand-950/50 dark:text-brand-300',
  accent: 'bg-accent-50 text-accent-600 dark:bg-accent-950/50 dark:text-accent-300',
  gold: 'bg-gold-50 text-gold-600 dark:bg-gold-600/15 dark:text-gold-300',
}
</script>

<template>
  <div>
    <!-- Welcome banner -->
    <div class="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-600 via-brand-600 to-brand-700 p-6 text-white shadow-glow sm:p-8">
      <div class="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/10 blur-2xl" aria-hidden="true" />
      <div class="relative flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div class="flex items-center gap-4">
          <span class="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white/15 text-lg font-bold text-white backdrop-blur ring-2 ring-white/20">{{ initials }}</span>
          <div>
            <p class="text-sm font-medium text-brand-50">{{ greeting }},</p>
            <h1 class="font-display text-2xl font-extrabold sm:text-3xl">{{ firstName }} 👋</h1>
            <p class="mt-0.5 text-sm text-brand-100">{{ user.email }}</p>
          </div>
        </div>
        <span class="inline-flex items-center gap-1.5 self-start rounded-full bg-white/15 px-3 py-1.5 text-xs font-bold uppercase tracking-wide backdrop-blur">
          <component :is="isAdmin ? ShieldCheck : Award" class="h-3.5 w-3.5" /> {{ isAdmin ? 'Administrator' : 'Member' }}
        </span>
      </div>
      <div class="relative mt-6 grid grid-cols-3 gap-3">
        <div class="rounded-2xl bg-white/10 p-3 text-center backdrop-blur"><p class="font-display text-2xl font-extrabold">{{ savedCount }}</p><p class="text-[11px] text-brand-100">Saved</p></div>
        <div class="rounded-2xl bg-white/10 p-3 text-center backdrop-blur"><p class="font-display text-2xl font-extrabold">{{ downloads.length }}</p><p class="text-[11px] text-brand-100">Downloads</p></div>
        <div class="rounded-2xl bg-white/10 p-3 text-center backdrop-blur"><p class="font-display text-2xl font-extrabold">{{ scores.length }}</p><p class="text-[11px] text-brand-100">Quizzes</p></div>
      </div>
    </div>

    <!-- Quick access -->
    <div class="mt-6 grid gap-5 sm:grid-cols-3">
      <RouterLink v-for="q in quick" :key="q.name" :to="q.to" class="card card-hover group p-6">
        <span class="flex h-11 w-11 items-center justify-center rounded-xl" :class="accentMap[q.accent]"><component :is="q.icon" class="h-5 w-5" /></span>
        <p class="mt-4 font-semibold text-ink-900 dark:text-white">{{ q.name }}</p>
        <span class="mt-1 inline-flex items-center gap-1 text-sm text-brand-600 dark:text-brand-400">Open <ArrowRight class="h-4 w-4 transition-transform group-hover:translate-x-1" /></span>
      </RouterLink>
    </div>

    <!-- Admin shortcut -->
    <RouterLink v-if="isAdmin" to="/admin" class="mt-6 flex items-center justify-between rounded-2xl border border-accent-200 bg-accent-50/60 p-5 dark:border-accent-900/40 dark:bg-accent-950/20">
      <div class="flex items-center gap-3">
        <ShieldCheck class="h-6 w-6 text-accent-600" />
        <div><p class="font-semibold text-ink-900 dark:text-white">Admin Panel</p><p class="text-sm text-ink-500 dark:text-ink-400">Manage content & users</p></div>
      </div>
      <ArrowRight class="h-5 w-5 text-accent-600" />
    </RouterLink>

    <!-- Privileges -->
    <div class="mt-8">
      <h2 class="font-display text-lg font-bold text-ink-900 dark:text-white">Your member privileges</h2>
      <div class="mt-4 grid gap-4 sm:grid-cols-2">
        <div v-for="p in privileges" :key="p.title" class="card flex items-start gap-3 p-5">
          <span class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600 dark:bg-brand-950/50 dark:text-brand-300"><component :is="p.icon" class="h-5 w-5" /></span>
          <div><p class="font-semibold text-ink-900 dark:text-white">{{ p.title }}</p><p class="mt-0.5 text-sm text-ink-500 dark:text-ink-400">{{ p.desc }}</p></div>
        </div>
      </div>
    </div>
  </div>
</template>
