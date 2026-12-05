import { useEffect, useMemo, useState } from 'react'
import { cards, CATEGORIES } from './data/cards.js'
import { siteConfig } from './config.js'
import Home from './components/Home.jsx'
import Round1 from './components/Round1.jsx'
import Round1Result from './components/Round1Result.jsx'
import Round2 from './components/Round2.jsx'
import Top10Result from './components/Top10Result.jsx'
import Round3 from './components/Round3.jsx'
import Top3Detail from './components/Top3Detail.jsx'
import FinalResult from './components/FinalResult.jsx'
import './App.css'

const STORAGE_KEY = siteConfig.storageKey

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return null
    return JSON.parse(raw)
  } catch {
    return null
  }
}

const initialState = {
  screen: 'home',
  round1Index: 0,
  round1Kept: [],
  round2Selected: [],
  top10: [],
  round3Selected: [],
  top3: [],
  top3Answers: {},
}

export default function App() {
  const [state, setState] = useState(() => ({ ...initialState, ...loadState() }))

  useEffect(() => {
    document.title = siteConfig.pageTitle
  }, [])

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  }, [state])

  const cardsById = useMemo(() => {
    const map = {}
    cards.forEach((c) => { map[c.id] = c })
    return map
  }, [])

  const patch = (partial) => setState((s) => ({ ...s, ...partial }))

  const resetAll = () => {
    localStorage.removeItem(STORAGE_KEY)
    setState({ ...initialState })
  }

  const handleStart = () => {
    patch({
      screen: 'round1',
      round1Index: 0,
      round1Kept: [],
      round2Selected: [],
      top10: [],
      round3Selected: [],
      top3: [],
      top3Answers: {},
    })
  }

  const handleDecision = (keep) => {
    const card = cards[state.round1Index]
    const nextKept = keep ? [...state.round1Kept, card.id] : state.round1Kept
    const nextIndex = state.round1Index + 1
    if (nextIndex >= cards.length) {
      patch({ round1Kept: nextKept, round1Index: nextIndex, screen: 'round1-result' })
    } else {
      patch({ round1Kept: nextKept, round1Index: nextIndex })
    }
  }

  const goTop10Round = () => {
    patch({ screen: 'round2', round2Selected: [] })
  }

  const toggleRound2 = (id) => {
    const selected = state.round2Selected
    if (selected.includes(id)) {
      patch({ round2Selected: selected.filter((x) => x !== id) })
    } else if (selected.length < 10) {
      patch({ round2Selected: [...selected, id] })
    }
  }

  const confirmTop10 = () => {
    patch({ top10: state.round2Selected, screen: 'top10-result' })
  }

  const goTop3Round = () => {
    patch({ screen: 'round3', round3Selected: [] })
  }

  const toggleRound3 = (id) => {
    const selected = state.round3Selected
    if (selected.includes(id)) {
      patch({ round3Selected: selected.filter((x) => x !== id) })
    } else if (selected.length < 3) {
      patch({ round3Selected: [...selected, id] })
    }
  }

  const confirmTop3 = () => {
    patch({ top3: state.round3Selected, screen: 'top3-detail' })
  }

  const setAnswer = (id, text) => {
    patch({ top3Answers: { ...state.top3Answers, [id]: text } })
  }

  const finish = () => {
    patch({ screen: 'final' })
  }

  const categoryCounts = useMemo(() => {
    const counts = {}
    CATEGORIES.forEach((c) => { counts[c] = 0 })
    state.top10.forEach((id) => {
      const c = cardsById[id]
      if (c) counts[c.category] = (counts[c.category] || 0) + 1
    })
    return counts
  }, [state.top10, cardsById])

  return (
    <div className="app-shell">
      {state.screen === 'home' && (
        <Home onStart={handleStart} />
      )}

      {state.screen === 'round1' && (
        <Round1
          card={cards[state.round1Index]}
          index={state.round1Index}
          total={cards.length}
          onKeep={() => handleDecision(true)}
          onDrop={() => handleDecision(false)}
        />
      )}

      {state.screen === 'round1-result' && (
        <Round1Result
          keptCards={state.round1Kept.map((id) => cardsById[id])}
          onNext={goTop10Round}
        />
      )}

      {state.screen === 'round2' && (
        <Round2
          candidateCards={state.round1Kept.map((id) => cardsById[id])}
          selected={state.round2Selected}
          onToggle={toggleRound2}
          onConfirm={confirmTop10}
        />
      )}

      {state.screen === 'top10-result' && (
        <Top10Result
          top10Cards={state.top10.map((id) => cardsById[id])}
          categoryCounts={categoryCounts}
          onNext={goTop3Round}
        />
      )}

      {state.screen === 'round3' && (
        <Round3
          top10Cards={state.top10.map((id) => cardsById[id])}
          selected={state.round3Selected}
          onToggle={toggleRound3}
          onConfirm={confirmTop3}
        />
      )}

      {state.screen === 'top3-detail' && (
        <Top3Detail
          top3Cards={state.top3.map((id) => cardsById[id])}
          answers={state.top3Answers}
          onChangeAnswer={setAnswer}
          onFinish={finish}
        />
      )}

      {state.screen === 'final' && (
        <FinalResult
          top3Cards={state.top3.map((id) => cardsById[id])}
          answers={state.top3Answers}
          top10Cards={state.top10.map((id) => cardsById[id])}
          categoryCounts={categoryCounts}
          onReset={resetAll}
        />
      )}
    </div>
  )
}
