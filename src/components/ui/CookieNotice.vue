<script setup>
import { ref, onMounted } from 'vue'
import { RouterLink } from 'vue-router'
import { Cookie, X } from 'lucide-vue-next'

const KEY = 'menya-cookie-ack'
const show = ref(false)

onMounted(() => {
  try { show.value = localStorage.getItem(KEY) !== 'yes' } catch { show.value = false }
})
function accept() {
  try { localStorage.setItem(KEY, 'yes') } catch {}
  show.value = false
}
</script>

<template>
  <Transition name="cookie">
    <div v-if="show" class="fixed inset-x-0 bottom-0 z-[70] p-4 sm:p-5">
      <div class="container-page">
        <div class="flex flex-col items-start gap-4 rounded-2xl border border-ink-200 bg-white p-4 shadow-soft sm:flex-row sm:items-center sm:justify-between dark:border-ink-700 dark:bg-ink-900">
          <div class="flex items-start gap-3">
            <span class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600 dark:bg-brand-950/50 dark:text-brand-300">
              <Cookie class="h-5 w-5" />
            </span>
            <p class="text-sm text-ink-600 dark:text-ink-300">
              MENYA uses essential local storage to keep you signed in and remember your preferences. See our
              <RouterLink to="/privacy" class="font-semibold text-brand-700 hover:underline dark:text-brand-400">Privacy Policy</RouterLink>.
            </p>
          </div>
          <div class="flex shrink-0 items-center gap-2 self-end sm:self-auto">
            <button @click="accept" class="btn btn-primary btn-sm">Got it</button>
            <button @click="accept" class="rounded-lg p-2 text-ink-400 hover:bg-ink-100 hover:text-ink-700 dark:hover:bg-ink-800" aria-label="Dismiss">
              <X class="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  </Transition>
</template>

<style scoped>
.cookie-enter-active,
.cookie-leave-active { transition: all 0.35s cubic-bezier(0.16, 1, 0.3, 1); }
.cookie-enter-from,
.cookie-leave-to { opacity: 0; transform: translateY(20px); }
</style>
