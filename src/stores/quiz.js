import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useQuizStore = defineStore('quiz', () => {
  const questions = ref([])
  const quizTitle = ref('')
  const quizDescription = ref('')
  const loading = ref(false)
  const error = ref(null)

  const clientName = ref('')
  const consultantName = ref('')
  const montantInvestir = ref('')

  const quizStarted = ref(false)
  const quizCompleted = ref(false)

  const flowStep = ref('quiz') // quiz → investment → results

  const currentQuestionIndex = ref(0)
  const answers = ref({})

  const selectedSupports = ref([])
  const investmentData = ref({})

  const etfList = [
    'MSCI World ETF',
    'S&P 500 ETF',
    'Nasdaq 100 ETF',
    'Emerging Markets ETF',
    'Euro Stoxx 50 ETF'
  ]

  const currentQuestion = computed(() =>
    questions.value[currentQuestionIndex.value]
  )

  const totalQuestions = computed(() => questions.value.length)

  const isFirstQuestion = computed(() => currentQuestionIndex.value === 0)
  const isLastQuestion = computed(
    () => currentQuestionIndex.value === totalQuestions.value - 1
  )

  const progress = computed(() =>
    totalQuestions.value > 0
      ? ((currentQuestionIndex.value + 1) / totalQuestions.value) * 100
      : 0
  )

  async function loadQuestions() {
    loading.value = true
    error.value = null
    try {
      const res = await fetch('/questions.json')
      const data = await res.json()

      questions.value = data.questions
      quizTitle.value = data.title
      quizDescription.value = data.description
    } catch (e) {
      error.value = e.message
    } finally {
      loading.value = false
    }
  }

  function setAnswer(questionId, answer) {
    answers.value[questionId] = answer

    if (questionId === 1) {
      selectedSupports.value = answer
    }
  }

  function getAnswer(id) {
    return answers.value[id]
  }

  function nextQuestion() {
    if (currentQuestionIndex.value < totalQuestions.value - 1) {
      currentQuestionIndex.value++
    }
  }

  function prevQuestion() {
    if (currentQuestionIndex.value > 0) {
      currentQuestionIndex.value--
    }
  }

  function goToInvestment() {
    flowStep.value = 'investment'
  }

  function goToResults() {
    flowStep.value = 'results'
  }

  // ✅ FIXED BACK NAVIGATION
  function goBack() {
    if (flowStep.value === 'investment') {
      flowStep.value = 'quiz'
      currentQuestionIndex.value = totalQuestions.value - 1
      return
    }

    if (flowStep.value === 'results') {
      flowStep.value = 'investment'
      return
    }

    if (currentQuestionIndex.value > 0) {
      currentQuestionIndex.value--
    }
  }

  function resetQuiz() {
    flowStep.value = 'quiz'
    currentQuestionIndex.value = 0
    answers.value = {}
    quizCompleted.value = false
    quizStarted.value = false

    selectedSupports.value = []
    investmentData.value = {}

    clientName.value = ''
    consultantName.value = ''
    montantInvestir.value = ''
  }

  function getResults() {
    return questions.value.map(q => ({
      question: q.question,
      type: q.type,
      options: q.options,
      userAnswer: answers.value[q.id]
    }))
  }

  return {
    questions,
    quizTitle,
    quizDescription,
    loading,
    error,

    clientName,
    consultantName,
    montantInvestir,
    quizStarted,
    quizCompleted,

    flowStep,
    currentQuestionIndex,
    answers,

    selectedSupports,
    investmentData,
    etfList,

    currentQuestion,
    totalQuestions,
    progress,
    isFirstQuestion,
    isLastQuestion,

    loadQuestions,
    setAnswer,
    getAnswer,
    nextQuestion,
    prevQuestion,
    goToInvestment,
    goToResults,
    goBack,
    resetQuiz,
    getResults
  }
})
