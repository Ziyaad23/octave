<script setup>
import { ref } from 'vue'
import { useQuizStore } from '../stores/quiz'

const quiz = useQuizStore()

const client = ref('')
const consultant = ref('')
const montant = ref('')

function startQuiz() {
  if (!client.value || !consultant.value || !montant.value) return

  quiz.clientName = client.value
  quiz.consultantName = consultant.value
  quiz.montantInvestir = montant.value
  quiz.quizStarted = true
}
</script>

<template>
  <div class="bg-white rounded-xl shadow-lg p-8">
    <h2 class="text-2xl font-bold text-slate-800 mb-6 text-center">
      Start Survey
    </h2>

    <div class="space-y-4">
      <input
        v-model="client"
        type="text"
        placeholder="Client Name"
        class="w-full p-3 border rounded-lg"
      />

      <input
        v-model="consultant"
        type="text"
        placeholder="Consultant Name"
        class="w-full p-3 border rounded-lg"
      />

      <input
        v-model="montant"
        type="number"
        placeholder="Montant à investir"
        class="w-full p-3 border rounded-lg"
      />
      
    </div>

    <button
      @click="startQuiz"
      class="mt-6 w-full bg-indigo-600 text-white py-3 rounded-lg hover:bg-indigo-700"
    >
      Start
    </button>
  </div>
</template>