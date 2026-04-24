<script setup>
import { useQuizStore } from '../stores/quiz'

const quiz = useQuizStore()

function isSelected(optionId) {
  const answer = quiz.getAnswer(quiz.currentQuestion.id)

  if (quiz.currentQuestion.type === 'single') {
    return answer === optionId
  }

  return Array.isArray(answer) && answer.includes(optionId)
}

function handleSingleSelect(id) {
  quiz.setAnswer(quiz.currentQuestion.id, id)
}

function handleMultipleSelect(id) {
  const current = quiz.getAnswer(quiz.currentQuestion.id) || []

  const index = current.indexOf(id)

  if (index === -1) current.push(id)
  else current.splice(index, 1)

  quiz.setAnswer(quiz.currentQuestion.id, [...current])
}

function canProceed() {
  const answer = quiz.getAnswer(quiz.currentQuestion.id)

  if (quiz.currentQuestion.type === 'single') {
    return !!answer
  }

  return Array.isArray(answer) && answer.length > 0
}

function goNext() {
  if (!quiz.isLastQuestion) {
    quiz.nextQuestion()
    return
  }

  const supports = quiz.getAnswer(1) || []
  quiz.selectedSupports = supports

  quiz.goToInvestment()
}
</script>

<template>
  <div class="bg-white p-6 rounded-xl shadow">
    <h2 class="text-xl font-bold mb-4">
      {{ quiz.currentQuestion.question }}
    </h2>

    <div class="space-y-3">
      <button
        v-for="opt in quiz.currentQuestion.options"
        :key="opt.id"
        @click="
          quiz.currentQuestion.type === 'single'
            ? handleSingleSelect(opt.id)
            : handleMultipleSelect(opt.id)
        "
        :class="[
          'w-full p-3 border rounded-lg text-left',
          isSelected(opt.id) ? 'bg-indigo-50 border-indigo-600' : '',
        ]"
      >
        {{ opt.text }}
      </button>
    </div>

    <div class="flex justify-between mt-6">
      <button @click="quiz.goBack">Previous</button>

      <button
        @click="goNext"
        :disabled="!canProceed()"
        class="bg-indigo-600 text-white px-4 py-2 rounded"
      >
        Next
      </button>
    </div>
  </div>
</template>
