<template>
  <div class="min-h-screen bg-slate-50 p-6">
    <QuizStart v-if="!quiz.quizStarted" />

    <QuizQuestion v-else-if="quiz.flowStep === 'quiz'" />

    <InvestmentStep v-else-if="quiz.flowStep === 'investment'" />

    <QuizResults v-else-if="quiz.flowStep === 'results'" />
  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import { useQuizStore } from './stores/quiz'

import QuizStart from './components/QuizStart.vue'
import QuizQuestion from './components/QuizQuestion.vue'
import InvestmentStep from './components/InvestmentStep.vue'
import QuizResults from './components/QuizResults.vue'

const quiz = useQuizStore()

onMounted(() => {
  quiz.loadQuestions()
})
</script>
