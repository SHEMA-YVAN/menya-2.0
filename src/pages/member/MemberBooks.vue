<script setup>
import { ref, computed } from 'vue'
import { BookOpen } from 'lucide-vue-next'
import SearchBar from '@/components/ui/SearchBar.vue'
import BookCard from '@/components/cards/BookCard.vue'
import EmptyState from '@/components/ui/EmptyState.vue'
import OfflineState from '@/components/ui/OfflineState.vue'
import SkeletonCard from '@/components/ui/SkeletonCard.vue'
import PreviewModal from '@/components/ui/PreviewModal.vue'
import ToastHost from '@/components/ui/ToastHost.vue'
import { useResourceFilter } from '@/composables/useResourceFilter'
import { useContentStore } from '@/composables/useContentStore'
import { useDownload } from '@/composables/useDownload'
import { useMeta } from '@/composables/useMeta'
import { LEVELS, SUBJECTS } from '@/data/constants'

useMeta({ title: 'Books — Dashboard' })
const { books, loading, online, loadAll } = useContentStore()
const { download } = useDownload()

const { query, selected, results, setFacet, reset } = useResourceFilter(books, {
  searchKeys: ['title', 'subject', 'level', 'author'],
  facets: { level: 'level', subject: 'subject' },
})

const previewBook = ref(null)
function onDownload(b) { download('books', b, b.title); previewBook.value = null }
</script>

<template>
  <div>
    <div class="mb-6 flex flex-wrap items-end justify-between gap-3">
      <div>
        <h1 class="flex items-center gap-2 font-display text-2xl font-extrabold text-ink-900 dark:text-white">
          <BookOpen class="h-6 w-6 text-brand-600" /> Curriculum Books
        </h1>
        <p class="mt-1 text-ink-500 dark:text-ink-400">Browse, preview and download books for every level.</p>
      </div>
    </div>

    <!-- Filters -->
    <div class="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center">
      <div class="sm:max-w-xs sm:flex-1"><SearchBar v-model="query" placeholder="Search books…" /></div>
      <div class="flex gap-2">
        <select :value="selected.level" @change="setFacet('level', $event.target.value)" class="select !py-2.5">
          <option value="all">All levels</option>
          <option v-for="l in LEVELS" :key="l.id" :value="l.id">{{ l.id }}</option>
        </select>
        <select :value="selected.subject" @change="setFacet('subject', $event.target.value)" class="select !py-2.5">
          <option value="all">All subjects</option>
          <option v-for="s in SUBJECTS" :key="s" :value="s">{{ s }}</option>
        </select>
      </div>
    </div>

    <div v-if="loading" class="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
      <SkeletonCard v-for="n in 6" :key="n" variant="book" />
    </div>
    <OfflineState v-else-if="!online && !books.length" :retrying="loading" @retry="loadAll(true)" />
    <div v-else-if="results.length" class="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
      <BookCard v-for="b in results" :key="b.id" :book="b" @view="previewBook = b" @download="onDownload" />
    </div>
    <EmptyState v-else title="No books found" message="Try a different search or filter." @reset="reset" />

    <PreviewModal
      :open="!!previewBook"
      :title="previewBook?.title || ''"
      :subtitle="previewBook ? `${previewBook.subject} · ${previewBook.level}` : ''"
      :pdf-url="previewBook?.pdfUrl || ''"
      @close="previewBook = null"
      @download="onDownload(previewBook)"
    />
    <ToastHost />
  </div>
</template>
