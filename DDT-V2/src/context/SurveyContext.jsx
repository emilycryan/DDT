import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { FIRST_QUESTION_ID, END, resolveNext } from '../survey/questions.js'

/**
 * All survey state lives in React memory only. Nothing is written to
 * localStorage, cookies, or a server — when the user leaves or refreshes
 * the page, everything is gone.
 *
 * answers maps questionId -> answer value:
 *   name questions   → string | null (null = declined to share)
 *   radio            → option value string
 *   checkbox         → array of option value strings (+ answers.<id>_other text)
 *   age              → number
 *   zip (location)   → { zip } or { preference, state? }
 *   language         → array of up to 3 language strings
 */
const SurveyContext = createContext(null)

const LOCATOR_HASH = '#/locator'

function startsOnLocator() {
  return typeof window !== 'undefined' && window.location.hash === LOCATOR_HASH
}

export function SurveyProvider({ children }) {
  // The final screen has its own URL (#/locator); loading it directly
  // opens the locator with no survey answers.
  const [phase, setPhase] = useState(startsOnLocator() ? 'results' : 'landing')
  const [currentQuestionId, setCurrentQuestionId] = useState(FIRST_QUESTION_ID)
  const [answers, setAnswers] = useState(
    startsOnLocator() ? { role: 'browse' } : {},
  )
  // history of visited question ids, so Back works across branches
  const [history, setHistory] = useState([])
  // how the results screen was reached: 'survey' | 'browse' | 'skip' | null
  const [resultsOrigin, setResultsOrigin] = useState(
    startsOnLocator() ? 'skip' : null,
  )

  // keep the URL in sync with the phase
  useEffect(() => {
    const onLocator = window.location.hash === LOCATOR_HASH
    if (phase === 'results' && !onLocator) {
      window.history.pushState(null, '', LOCATOR_HASH)
    } else if (phase !== 'results' && onLocator) {
      window.history.pushState(
        null,
        '',
        window.location.pathname + window.location.search,
      )
    }
  }, [phase])

  // browser back/forward between the survey and the locator URL
  useEffect(() => {
    const onPop = () => {
      if (window.location.hash === LOCATOR_HASH) {
        setAnswers((prev) => (prev.role ? prev : { role: 'browse' }))
        setResultsOrigin((prev) => prev ?? 'skip')
        setPhase('results')
      } else {
        setPhase((prev) => (prev === 'results' ? 'landing' : prev))
      }
    }
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])

  const startSurvey = useCallback(() => {
    setAnswers({})
    setHistory([])
    setCurrentQuestionId(FIRST_QUESTION_ID)
    setPhase('survey')
  }, [])

  /**
   * Record the answer(s) and advance. `extra` lets a question store
   * secondary values (e.g. "Something else" free text) in the same step.
   */
  const answerQuestion = useCallback(
    (questionId, value, extra = {}) => {
      const newAnswers = { ...answers, [questionId]: value, ...extra }
      setAnswers(newAnswers)
      const nextId = resolveNext(questionId, newAnswers)
      if (nextId === END) {
        // currentQuestionId stays on the last answered question, so
        // backToSurvey can return straight to it. Exiting via Q02
        // "just browsing" does not count as taking the survey.
        setResultsOrigin(newAnswers.role === 'browse' ? 'browse' : 'survey')
        setPhase('results')
      } else {
        setHistory((prev) => [...prev, questionId])
        setCurrentQuestionId(nextId)
      }
    },
    [answers],
  )

  const goBack = useCallback(() => {
    setHistory((prev) => {
      if (prev.length === 0) {
        setPhase('landing')
        return prev
      }
      const next = [...prev]
      const last = next.pop()
      setCurrentQuestionId(last)
      return next
    })
  }, [])

  /** Landing-page shortcut straight to the program locator (the
      unfiltered "just browsing" end screen). */
  const skipToLocator = useCallback(() => {
    setAnswers({ role: 'browse' })
    setHistory([])
    setResultsOrigin('skip')
    setPhase('results')
  }, [])

  const restart = useCallback(() => {
    setAnswers({})
    setHistory([])
    setResultsOrigin(null)
    setCurrentQuestionId(FIRST_QUESTION_ID)
    setPhase('landing')
  }, [])

  /** Return from the results screen to the last survey question. */
  const backToSurvey = useCallback(() => {
    setResultsOrigin(null)
    setPhase('survey')
  }, [])

  const value = useMemo(
    () => ({
      phase,
      currentQuestionId,
      answers,
      startSurvey,
      answerQuestion,
      goBack,
      skipToLocator,
      backToSurvey,
      resultsOrigin,
      restart,
    }),
    [phase, currentQuestionId, answers, startSurvey, answerQuestion, goBack, skipToLocator, backToSurvey, resultsOrigin, restart],
  )

  return <SurveyContext.Provider value={value}>{children}</SurveyContext.Provider>
}

export function useSurvey() {
  const ctx = useContext(SurveyContext)
  if (!ctx) {
    throw new Error('useSurvey must be used inside <SurveyProvider>')
  }
  return ctx
}
