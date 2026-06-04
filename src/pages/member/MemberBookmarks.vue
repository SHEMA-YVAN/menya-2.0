<script setup>
import { onMounted } from 'vue'
import { Bookmark, BookOpen, FileText } from 'lucide-vue-next'
import BookCard from '@/components/cards/BookCard.vue'
import PastPaperCard from '@/components/cards/PastPaperCard.vue'
import PreviewModal from '@/components/ui/PreviewModal.vue'
import ToastHost from '@/components/ui/ToastHost.vue'
import { ref } from 'vue'
import { useMemberData } from '@/composables/useMemberData'
import { useDownload } from '@/composables/useDownload'
import { useMeta } from '@/composables/useMeta'

useMeta({ title: 'My Bookmarks — Dashboard' })
const { savedBooks, savedPapers, savedCount, ensureLoaded } = useMemberData()
const { download } = useDownload()
onMounted(ensureLoaded)

const previewBook = ref(null)
const previewPaper = ref(null)
</script>

<template>
  <div>
    <div class="mb-6">
      <h1 class="flex items-center gap-2 font-display text-2xl font-extrabold text-ink-900 dark:text-white">
        <Bookmark class="h-6 w-6 text-brand-600" /> My Bookmarks
      </h1>
      <p class="mt-1 text-ink-500 dark:text-ink-400">{{ savedCount }} saved resource{{ savedCount === 1 ? '' : 's' }}.</p>
    </div>

    <section class="mb-8">
      <h2 class="mb-3 flex items-center gap-2 font-display text-lg font-bold text-ink-900 dark:text-white"><BookOpen class="h-5 w-5 text-brand-600" /> Saved books ({{ savedBooks.length }})</h2>
      <div v-if="savedBooks.length" class="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        <BookCard v-for="b in savedBooks" :key="b.id" :book="b" @view="previewBook = b" @download="download('books', b, b.title)" />
      </div>
      <p v-else class="rounded-2xl border border-dashed border-ink-200 py-10 text-center text-sm text-ink-400 dark:border-ink-700">
        No saved books yet. Tap the bookmark icon on any book to save it.
      </p>
    </section>

    <section>
      <h2 class="mb-3 flex items-center gap-2 font-display text-lg font-bold text-ink-900 dark:text-white"><FileText class="h-5 w-5 text-accent-600" /> Saved past papers ({{ savedPapers.length }})</h2>
      <div v-if="savedPapers.length" class="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        <PastPaperCard v-for="p in savedPapers" :key="p.id" :paper="p" @preview="previewPaper = p" @download="download('papers', p, p.subject + ' ' + p.level)" />
      </div>
      <p v-else class="rounded-2xl border border-dashed border-ink-200 py-10 text-center text-sm text-ink-400 dark:border-ink-700">
        No saved past papers yet.
      </p>
    </section>

    <PreviewModal :open="!!previewBook" :title="previewBook?.title || ''" :pdf-url="previewBook?.pdfUrl || ''" @close="previewBook = null" @download="download('books', previewBook, previewBook.title)" />
    <PreviewModal :open="!!previewPaper" :title="previewPaper ? `${previewPaper.subject} — ${previewPaper.level}` : ''" :pdf-url="previewPaper?.pdfUrl || ''" @close="previewPaper = null" @download="download('papers', previewPaper, previewPaper.subject)" />
    <ToastHost />
  </div>
</template>
