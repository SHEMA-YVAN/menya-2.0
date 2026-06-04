<script setup>
import { ref } from 'vue'
import { FileText } from 'lucide-vue-next'
import SearchBar from '@/components/ui/SearchBar.vue'
import PastPaperCard from '@/components/cards/PastPaperCard.vue'
import EmptyState from '@/components/ui/EmptyState.vue'
import OfflineState from '@/components/ui/OfflineState.vue'
import SkeletonCard from '@/components/ui/SkeletonCard.vue'
import PreviewModal from '@/components/ui/PreviewModal.vue'
import ToastHost from '@/components/ui/ToastHost.vue'
import { useResourceFilter } from '@/composables/useResourceFilter'
import { useContentStore } from '@/composables/useContentStore'
import { useDownload } from '@/composables/useDownload'
import { useMeta } from '@/composables/useMeta'
import { EXAM_LEVELS, EXAM_YEARS, SUBJECTS } from '@/data/constants'

useMeta({ title: 'Past Papers — Dashboard' })
const { pastPapers, loading, online, loadAll } = useContentStore()
const { download } = useDownload()

const { query, selected, results, setFacet, reset } = useResourceFilter(pastPapers, {
  searchKeys: ['subject', 'level', 'year', 'type'],
  facets: { level: 'level', subject: 'subject', year: 'year' },
})

const previewPaper = ref(null)
function onDownload(p) { download('papers', p, `${p.subject} ${p.level} (${p.year})`); previewPaper.value = null }
</script>

<template>
  <div>
    <div class="mb-6">
      <h1 class="flex items-center gap-2 font-display text-2xl font-extrabold text-ink-900 dark:text-white">
        <FileText class="h-6 w-6 text-accent-600" /> National Past Papers
      </h1>
      <p class="mt-1 text-ink-500 dark:text-ink-400">Practise with real P6, S3 and S6 examination papers.</p>
    </div>

    <div class="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center">
      <div class="sm:max-w-xs sm:flex-1"><SearchBar v-model="query" placeholder="Search papers…" /></div>
      <div class="flex flex-wrap gap-2">
        <select :value="selected.level" @change="setFacet('level', $event.target.value)" class="select !py-2.5">
          <option value="all">All levels</option>
          <option v-for="l in EXAM_LEVELS" :key="l" :value="l">{{ l }}</option>
        </select>
        <select :value="selected.subject" @change="setFacet('subject', $event.target.value)" class="select !py-2.5">
          <option value="all">All subjects</option>
          <option v-for="s in SUBJECTS" :key="s" :value="s">{{ s }}</option>
        </select>
        <select :value="selected.year" @change="setFacet('year', $event.target.value)" class="select !py-2.5">
          <option value="all">All years</option>
          <option v-for="y in EXAM_YEARS" :key="y" :value="y">{{ y }}</option>
        </select>
      </div>
    </div>

    <div v-if="loading" class="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
      <SkeletonCard v-for="n in 6" :key="n" variant="paper" />
    </div>
    <OfflineState v-else-if="!online && !pastPapers.length" :retrying="loading" @retry="loadAll(true)" />
    <div v-else-if="results.length" class="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
      <PastPaperCard v-for="p in results" :key="p.id" :paper="p" @preview="previewPaper = p" @download="onDownload" />
    </div>
    <EmptyState v-else title="No papers found" message="Try a different search or filter." @reset="reset" />

    <PreviewModal
      :open="!!previewPaper"
      :title="previewPaper ? `${previewPaper.subject} — ${previewPaper.level}` : ''"
      :subtitle="previewPaper ? `${previewPaper.type} · ${previewPaper.year}` : ''"
      :pdf-url="previewPaper?.pdfUrl || ''"
      @close="previewPaper = null"
      @download="onDownload(previewPaper)"
    />
    <ToastHost />
  </div>
</template>
