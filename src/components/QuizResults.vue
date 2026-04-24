<script setup>
import { useQuizStore } from '../stores/quiz'

const quiz = useQuizStore()
</script>

<template>
  <div class="bg-white p-6 rounded-xl">
    <button @click="quiz.goBack" class="mb-4 px-4 py-2 bg-slate-200 rounded">Back</button>

    <h2 class="text-2xl font-bold mb-4">Results</h2>

    <div v-for="s in quiz.selectedSupports" :key="s" class="mb-4 p-4 border rounded">
      <h3 class="font-semibold">
        {{ s === 'a' ? 'Assurance Vie' : s === 'b' ? 'Compte Titre' : 'PEA' }}
      </h3>

      <p>Montant: {{ quiz.investmentData[s + '_amount'] }} €</p>
      <p>ETF: {{ quiz.investmentData[s + '_etf'] }}</p>
    </div>
  </div>
</template>
