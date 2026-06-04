<script setup>
/**
 * Member dashboard exercises view.
 * Reuses the full interactive quiz from ExercisesPage, which already saves
 * scores to the logged-in user's account. Rendered inside the member shell.
 */
import ExercisesPage from '@/pages/ExercisesPage.vue'
</script>

<template>
  <div class="-mt-2">
    <ExercisesPage />
  </div>
</template>
