<script setup>
import { useQuizStore } from '../stores/quiz'

const quiz = useQuizStore()
</script>

<template>
  <div class="space-y-6">
    <div v-for="s in quiz.selectedSupports" :key="s" class="p-5 border rounded-xl bg-slate-50">
      <h3 class="font-bold mb-3">
        {{ s === 'a' ? 'Assurance Vie' : s === 'b' ? 'Compte Titre' : 'PEA' }}
      </h3>

      <input
        v-model="quiz.investmentData[s + '_amount']"
        type="number"
        placeholder="Montant à investir"
        class="w-full p-3 border rounded mb-3"
      />

      <select v-model="quiz.investmentData[s + '_etf']" class="w-full p-3 border rounded">
        <option disabled value="">Choisir ETF</option>
        <option v-for="etf in quiz.etfList" :key="etf">
          {{ etf }}
        </option>
      </select>
    </div>

    <div class="flex justify-between mt-8">
      <button @click="quiz.goBack" class="px-4 py-2 bg-slate-200 rounded">Previous</button>

      <button @click="quiz.goToResults()" class="px-4 py-2 bg-indigo-600 text-white rounded">
        Next
      </button>
    </div>
  </div>
</template>
