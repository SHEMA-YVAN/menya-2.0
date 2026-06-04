<script setup>
import { onMounted } from 'vue'
import { RouterLink } from 'vue-router'
import { Activity, Trophy, Download, BookOpen, FileText } from 'lucide-vue-next'
import { useMemberData } from '@/composables/useMemberData'
import { useMeta } from '@/composables/useMeta'

useMeta({ title: 'My Activity — Dashboard' })
const { downloads, scores, bestScore, avgScore, fmtDate, ensureLoaded } = useMemberData()
onMounted(ensureLoaded)
</script>

<template>
  <div>
    <div class="mb-6">
      <h1 class="flex items-center gap-2 font-display text-2xl font-extrabold text-ink-900 dark:text-white">
        <Activity class="h-6 w-6 text-brand-600" /> My Activity
      </h1>
      <p class="mt-1 text-ink-500 dark:text-ink-400">Your learning progress on MENYA.</p>
    </div>

    <!-- Quiz performance -->
    <section class="mb-8">
      <h2 class="mb-3 flex items-center gap-2 font-display text-lg font-bold text-ink-900 dark:text-white"><Trophy class="h-5 w-5 text-gold-500" /> Quiz performance</h2>
      <div v-if="scores.length" class="grid gap-4 sm:grid-cols-3">
        <div class="card p-5"><p class="text-xs text-ink-400">Quizzes taken</p><p class="mt-1 font-display text-2xl font-extrabold text-ink-900 dark:text-white">{{ scores.length }}</p></div>
        <div class="card p-5"><p class="text-xs text-ink-400">Average score</p><p class="mt-1 font-display text-2xl font-extrabold text-brand-600 dark:text-brand-400">{{ avgScore }}%</p></div>
        <div class="card p-5"><p class="text-xs text-ink-400">Best score</p><p class="mt-1 font-display text-2xl font-extrabold text-gold-500">{{ bestScore }}%</p></div>
      </div>
      <div v-if="scores.length" class="card mt-4 overflow-hidden">
        <div class="overflow-x-auto">
          <table class="w-full text-sm">
            <thead><tr class="border-b border-ink-100 bg-ink-50/60 text-left dark:border-ink-800 dark:bg-ink-800/40">
              <th class="px-4 py-2.5 font-semibold text-ink-600 dark:text-ink-300">Subject</th>
              <th class="px-4 py-2.5 font-semibold text-ink-600 dark:text-ink-300">Level</th>
              <th class="px-4 py-2.5 font-semibold text-ink-600 dark:text-ink-300">Score</th>
              <th class="px-4 py-2.5 font-semibold text-ink-600 dark:text-ink-300">Date</th>
            </tr></thead>
            <tbody>
              <tr v-for="(s, i) in scores.slice(0, 15)" :key="i" class="border-b border-ink-50 last:border-0 dark:border-ink-800/60">
                <td class="px-4 py-2.5 font-medium text-ink-800 dark:text-ink-100">{{ s.subject || 'Mixed' }}</td>
                <td class="px-4 py-2.5 text-ink-600 dark:text-ink-300">{{ s.level || '—' }}</td>
                <td class="px-4 py-2.5"><span class="badge" :class="(s.correct/s.total)>=0.7 ? 'badge-brand' : 'badge-gold'">{{ s.correct }}/{{ s.total }} · {{ Math.round((s.correct/s.total)*100) }}%</span></td>
                <td class="px-4 py-2.5 text-ink-500 dark:text-ink-400">{{ fmtDate(s.created_at) }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
      <p v-else class="rounded-2xl border border-dashed border-ink-200 py-10 text-center text-sm text-ink-400 dark:border-ink-700">
        No quizzes yet. <RouterLink to="/dashboard/exercises" class="font-semibold text-brand-600 hover:underline dark:text-brand-400">Try an exercise →</RouterLink>
      </p>
    </section>

    <!-- Downloads -->
    <section>
      <h2 class="mb-3 flex items-center gap-2 font-display text-lg font-bold text-ink-900 dark:text-white"><Download class="h-5 w-5 text-brand-600" /> Download history ({{ downloads.length }})</h2>
      <div v-if="downloads.length" class="card divide-y divide-ink-100 dark:divide-ink-800">
        <div v-for="(d, i) in downloads.slice(0, 25)" :key="i" class="flex items-center gap-3 px-4 py-3">
          <span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg" :class="d.item_type === 'book' ? 'bg-brand-50 text-brand-600 dark:bg-brand-950/50 dark:text-brand-300' : 'bg-accent-50 text-accent-600 dark:bg-accent-950/50 dark:text-accent-300'">
            <component :is="d.item_type === 'book' ? BookOpen : FileText" class="h-4.5 w-4.5" />
          </span>
          <div class="min-w-0 flex-1"><p class="truncate text-sm font-semibold text-ink-800 dark:text-ink-100">{{ d.title }}</p><p class="text-xs text-ink-400">{{ d.item_type }} · {{ fmtDate(d.created_at) }}</p></div>
        </div>
      </div>
      <p v-else class="rounded-2xl border border-dashed border-ink-200 py-10 text-center text-sm text-ink-400 dark:border-ink-700">
        No downloads yet.
      </p>
    </section>
  </div>
</template>
