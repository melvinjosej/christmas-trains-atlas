import { useState, useEffect, useCallback } from 'react'
import { statesData } from '../data/christmasTrainsData'
import { soundFX } from '../utils/soundEffects'

function QuizBanner({ isActive, onClose, selectedStateId, onSelectState }) {
  const [targetState, setTargetState] = useState(null)
  const [streak, setStreak] = useState(0)
  const [status, setStatus] = useState('asking')
  const [feedbackMsg, setFeedbackMsg] = useState('')

  const speakText = useCallback((text) => {
    if (localStorage.getItem('christmas-trains-muted') === 'true' || !window.speechSynthesis) return
    window.speechSynthesis.cancel()
    const clean = text.replace(/[\uE000-\uF8FF]|\uD83C[\uDC00-\uDFFF]|\uD83D[\uDC00-\uDFFF]|[\u2011-\u26FF]|\uD83E[\uDC00-\uDFFF]/g, '')
    const utterance = new SpeechSynthesisUtterance(clean)
    utterance.lang = 'en-US'
    utterance.rate = 0.9
    utterance.pitch = 1.15
    window.speechSynthesis.speak(utterance)
  }, [])

  const pickNewQuestion = useCallback(() => {
    const randomIdx = Math.floor(Math.random() * statesData.length)
    const picked = statesData[randomIdx]
    setTargetState(picked)
    setStatus('asking')
    setFeedbackMsg('')
    onSelectState(null)

    const train = picked.trains?.[0]
    const trainName = train?.name || 'Christmas train'
    const city = train?.city ? ` in ${train.city}` : ''
    const promptText = `Where on the map is ${picked.stateName}? Home to the ${trainName}${city}! Tap ${picked.stateName} on the map!`
    speakText(promptText)
  }, [onSelectState, speakText])

  useEffect(() => {
    if (!isActive) {
      window.speechSynthesis?.cancel()
      return
    }
    const timer = setTimeout(() => {
      if (!targetState) {
        pickNewQuestion()
      }
    }, 50)
    return () => clearTimeout(timer)
  }, [isActive, targetState, pickNewQuestion])

  useEffect(() => {
    if (!isActive || !targetState || !selectedStateId || status === 'correct') return

    const tapped = statesData.find(s => s.id === selectedStateId)
    if (!tapped) return

    const timer = setTimeout(() => {
      if (tapped.id === targetState.id) {
        soundFX.playJingleBells()
        setStatus('correct')
        setStreak(s => s + 1)
        const msg = `🎉 Ho-Ho-Hooray! You found ${targetState.stateName}!`
        setFeedbackMsg(msg)
        speakText(`Ho-Ho-Hooray! You found ${targetState.stateName}! Amazing job Jonah!`)
      } else {
        soundFX.playClick()
        setStatus('wrong')
        const msg = `🧐 That's ${tapped.stateName}! Keep looking for ${targetState.stateName} (${targetState.badgeEmoji})!`
        setFeedbackMsg(msg)
        speakText(`Oops, that is ${tapped.stateName}. Try finding ${targetState.stateName}!`)
      }
    }, 20)

    return () => clearTimeout(timer)
  }, [selectedStateId, isActive, targetState, status, speakText])

  if (!isActive || !targetState) return null

  const handleGiveHint = () => {
    soundFX.playWhistle()
    onSelectState(targetState.id)
  }

  return (
    <div className="bg-gradient-to-r from-emerald-700 via-teal-700 to-red-700 text-white px-4 py-3 shadow-xl border-b-4 border-amber-300 flex flex-col sm:flex-row items-center justify-between gap-3 z-30 font-kids select-none animate-fade-in">
      <div className="flex items-center space-x-3">
        <div className="bg-amber-400 text-amber-950 font-black px-3 py-1.5 rounded-2xl text-sm flex items-center space-x-1 shadow-sm shrink-0">
          <span>🎅 QUIZ</span>
          <span>• ⭐ {streak}</span>
        </div>

        <div className="text-sm sm:text-lg font-extrabold leading-snug">
          {status === 'correct' ? (
            <span className="text-amber-300">{feedbackMsg}</span>
          ) : (
            <div>
              <span>Find </span>
              <span className="underline decoration-amber-400 decoration-4 font-black text-amber-200">
                {targetState.badgeEmoji} {targetState.stateName}
              </span>
              <span className="hidden md:inline">
                {' '}— Home to {targetState.trains?.[0]?.name}!
              </span>
              {feedbackMsg && (
                <div className="text-xs sm:text-sm text-amber-200 font-bold mt-0.5">
                  {feedbackMsg}
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      <div className="flex items-center space-x-2 shrink-0">
        {status === 'correct' ? (
          <button
            onClick={() => { soundFX.playClick(); pickNewQuestion(); }}
            className="bg-amber-400 hover:bg-amber-300 active:scale-95 text-amber-950 font-black px-5 py-1.5 rounded-full shadow-md border-2 border-white cursor-pointer transition animate-bounce"
          >
            Next Train ➔
          </button>
        ) : (
          <button
            onClick={handleGiveHint}
            className="bg-amber-400 hover:bg-amber-300 active:scale-95 text-amber-950 font-bold text-xs sm:text-sm px-4 py-1.5 rounded-full shadow-md cursor-pointer transition"
            title="Show me where it is on the map!"
          >
            💡 Show Me!
          </button>
        )}

        <button
          onClick={() => { soundFX.playClick(); pickNewQuestion(); }}
          className="bg-white/20 hover:bg-white/30 text-white font-bold text-xs sm:text-sm px-3 py-1.5 rounded-full cursor-pointer transition"
          title="Skip to another state"
        >
          🔄 Skip
        </button>

        <button
          onClick={() => { soundFX.playClick(); onClose(); }}
          className="bg-red-500 hover:bg-red-600 text-white font-bold text-xs sm:text-sm px-3 py-1.5 rounded-full cursor-pointer transition border border-white/40"
          title="Exit Quiz Mode"
        >
          ✕ Exit
        </button>
      </div>
    </div>
  )
}

export default QuizBanner
