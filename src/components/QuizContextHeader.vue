<script setup>
import { useQuizStore } from '../stores/quiz'

const quiz = useQuizStore()
</script>

<template>
  <div
    class="sticky top-0 z-10 mb-4 backdrop-blur bg-white/80 border border-slate-200 rounded-xl shadow-sm px-4 py-3"
  >
    <div class="flex flex-wrap items-center justify-between gap-3 text-sm">
      <!-- Client -->
      <div class="flex items-center gap-2">
        <span class="text-slate-400">Client</span>
        <span class="font-semibold text-slate-800">
          {{ quiz.clientName || '—' }}
        </span>
      </div>

      <!-- Consultant -->
      <div class="flex items-center gap-2">
        <span class="text-slate-400">Consultant</span>
        <span class="font-semibold text-slate-800">
          {{ quiz.consultantName || '—' }}
        </span>
      </div>

      <!-- Investment -->
      <div class="flex items-center gap-2">
        <span class="text-slate-400">Investment</span>
        <span class="px-2 py-1 rounded-md bg-indigo-50 text-indigo-700 font-semibold">
          {{ quiz.montantInvestir || '0' }} €
        </span>
      </div>
    </div>
  </div>
</template>
