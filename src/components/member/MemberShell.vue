<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'
import { RouterLink, RouterView, useRouter } from 'vue-router'
import {
  LayoutDashboard, BookOpen, FileText, Brain, Bookmark, Activity, Settings,
  Menu, X, GraduationCap, Home,
} from 'lucide-vue-next'
import { useAuth } from '@/composables/useAuth'
import ThemeToggle from '@/components/ui/ThemeToggle.vue'
import LanguageSwitcher from '@/components/ui/LanguageSwitcher.vue'
import NotificationBell from '@/components/ui/NotificationBell.vue'
import UserMenu from '@/components/auth/UserMenu.vue'

const router = useRouter()
const { isAuthed, ready, user } = useAuth()
const mobileOpen = ref(false)

const nav = [
  { name: 'Overview', to: '/dashboard', icon: LayoutDashboard, exact: true },
  { name: 'Books', to: '/dashboard/books', icon: BookOpen },
  { name: 'Past Papers', to: '/dashboard/papers', icon: FileText },
  { name: 'Exercises', to: '/dashboard/exercises', icon: Brain },
  { name: 'My Bookmarks', to: '/dashboard/bookmarks', icon: Bookmark },
  { name: 'My Activity', to: '/dashboard/activity', icon: Activity },
  { name: 'Settings', to: '/dashboard/settings', icon: Settings },
]

const initials = computed(() => {
  const base = user.value?.name || user.value?.email || '?'
  return base.split(' ').map((w) => w[0]).slice(0, 2).join('').toUpperCase()
})

function isActive(item, path) {
  return path === item.to || (!item.exact && path.startsWith(item.to))
}
</script>

<template>
  <!-- Session check -->
  <div v-if="!ready" class="flex min-h-screen items-center justify-center bg-ink-50/60 dark:bg-ink-950">
    <span class="h-10 w-10 animate-spin rounded-full border-4 border-ink-200 border-t-brand-600 dark:border-ink-700 dark:border-t-brand-400" />
  </div>

  <!-- Not logged in -->
  <div v-else-if="!isAuthed" class="flex min-h-screen items-center justify-center bg-ink-50/60 px-5 dark:bg-ink-950">
    <div class="card max-w-md p-8 text-center">
      <h1 class="font-display text-2xl font-extrabold text-ink-900 dark:text-white">Please log in</h1>
      <p class="mt-2 text-ink-500 dark:text-ink-400">Your dashboard is only available to members.</p>
      <RouterLink to="/" class="btn btn-primary btn-lg mt-6">Go to homepage</RouterLink>
    </div>
  </div>

  <!-- Member shell -->
  <div v-else class="min-h-screen bg-ink-50/60 dark:bg-ink-950">
    <!-- Top bar -->
    <header class="sticky top-0 z-40 border-b border-ink-100 bg-white/90 backdrop-blur-xl dark:border-ink-800 dark:bg-ink-950/85">
      <div class="flex h-16 items-center justify-between px-4 sm:px-6">
        <div class="flex items-center gap-3">
          <button class="rounded-lg p-2 text-ink-600 hover:bg-ink-100 lg:hidden dark:text-ink-300 dark:hover:bg-ink-800" @click="mobileOpen = !mobileOpen" aria-label="Toggle menu">
            <Menu v-if="!mobileOpen" class="h-5 w-5" />
            <X v-else class="h-5 w-5" />
          </button>
          <RouterLink to="/dashboard" class="flex items-center gap-2.5">
            <span class="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 text-white">
              <GraduationCap class="h-5 w-5" />
            </span>
            <span class="font-display text-lg font-extrabold text-ink-900 dark:text-white">MENYA</span>
          </RouterLink>
        </div>
        <div class="flex items-center gap-2">
          <LanguageSwitcher />
          <ThemeToggle />
          <NotificationBell />
          <UserMenu />
        </div>
      </div>
    </header>

    <div class="mx-auto flex max-w-7xl gap-6 px-4 py-6 sm:px-6 lg:py-8">
      <!-- Sidebar (desktop) -->
      <aside class="hidden w-60 shrink-0 lg:block">
        <nav class="sticky top-24 space-y-1">
          <RouterLink
            v-for="item in nav"
            :key="item.to"
            :to="item.to"
            :class="[
              'flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-semibold transition-colors',
              isActive(item, $route.path)
                ? 'bg-brand-600 text-white shadow-soft'
                : 'text-ink-600 hover:bg-white hover:text-ink-900 dark:text-ink-300 dark:hover:bg-ink-900 dark:hover:text-white',
            ]"
          >
            <component :is="item.icon" class="h-4.5 w-4.5" /> {{ item.name }}
          </RouterLink>
          <RouterLink to="/" class="mt-4 flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-semibold text-ink-500 hover:bg-white hover:text-brand-700 dark:text-ink-400 dark:hover:bg-ink-900">
            <Home class="h-4.5 w-4.5" /> Back to site
          </RouterLink>
        </nav>
      </aside>

      <!-- Sidebar (mobile drawer) -->
      <Transition name="fade">
        <div v-if="mobileOpen" class="fixed inset-0 top-16 z-30 lg:hidden">
          <div class="absolute inset-0 bg-ink-950/40 backdrop-blur-sm" @click="mobileOpen = false" />
          <nav class="absolute left-0 top-0 h-full w-64 space-y-1 border-r border-ink-100 bg-white p-4 dark:border-ink-800 dark:bg-ink-950" @click="mobileOpen = false">
            <RouterLink
              v-for="item in nav"
              :key="item.to"
              :to="item.to"
              :class="[
                'flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-semibold transition-colors',
                isActive(item, $route.path) ? 'bg-brand-600 text-white' : 'text-ink-600 hover:bg-ink-100 dark:text-ink-300 dark:hover:bg-ink-800',
              ]"
            >
              <component :is="item.icon" class="h-4.5 w-4.5" /> {{ item.name }}
            </RouterLink>
            <RouterLink to="/" class="mt-4 flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-semibold text-ink-500 dark:text-ink-400">
              <Home class="h-4.5 w-4.5" /> Back to site
            </RouterLink>
          </nav>
        </div>
      </Transition>

      <!-- Content -->
      <main class="min-w-0 flex-1">
        <RouterView v-slot="{ Component }">
          <Transition name="route" mode="out-in">
            <component :is="Component" />
          </Transition>
        </RouterView>
      </main>
    </div>
  </div>
</template>

<style scoped>
.fade-enter-active,
.fade-leave-active { transition: opacity 0.2s ease; }
.fade-enter-from,
.fade-leave-to { opacity: 0; }
</style>
