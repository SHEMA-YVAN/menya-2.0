import { ref, computed } from 'vue'
import { api } from '@/lib/api'
import { useAuth } from '@/composables/useAuth'
import { useContentStore } from '@/composables/useContentStore'

/**
 * Shared member dashboard data: bookmarks (resolved to records),
 * download history and quiz scores. Singleton so all dashboard pages share it.
 */
const downloads = ref([])
const scores = ref([])
let loadedOnce = false

export function useMemberData() {
  const { isAuthed, ready, bookmarks, loadBookmarks } = useAuth()
  const { books, pastPapers } = useContentStore()

  async function loadActivity() {
    if (!isAuthed.value) return
    try {
      const [dl, sc] = await Promise.all([
        api.authGet('/users/me/downloads'),
        api.authGet('/users/me/scores'),
      ])
      downloads.value = dl
      scores.value = sc
    } catch { /* ignore */ }
  }

  function ensureLoaded() {
    if (loadedOnce) return
    loadedOnce = true
    if (isAuthed.value) { loadBookmarks(); loadActivity() }
  }

  const savedBooks = computed(() =>
    bookmarks.value.filter((b) => b.item_type === 'book')
      .map((b) => books.value.find((x) => String(x.id) === String(b.item_id))).filter(Boolean)
  )
  const savedPapers = computed(() =>
    bookmarks.value.filter((b) => b.item_type === 'paper')
      .map((b) => pastPapers.value.find((x) => String(x.id) === String(b.item_id))).filter(Boolean)
  )
  const savedCount = computed(() => savedBooks.value.length + savedPapers.value.length)

  const bestScore = computed(() =>
    scores.value.length ? Math.max(...scores.value.map((s) => Math.round((s.correct / s.total) * 100))) : null
  )
  const avgScore = computed(() => {
    if (!scores.value.length) return null
    const pcts = scores.value.map((s) => (s.correct / s.total) * 100)
    return Math.round(pcts.reduce((a, b) => a + b, 0) / pcts.length)
  })

  function fmtDate(d) {
    return d ? new Date(d.replace(' ', 'T') + 'Z').toLocaleDateString() : ''
  }

  return {
    downloads, scores, loadActivity, ensureLoaded,
    savedBooks, savedPapers, savedCount, bestScore, avgScore, fmtDate,
    ready, isAuthed,
  }
}
