import { useState, useEffect, useRef, useCallback } from 'react'
import { statesData } from '../data/christmasTrainsData'
import { soundFX } from '../utils/soundEffects'

// Special train/city voice keywords so Jonah can say "Niles Canyon", "Polar Express", "Fremont", etc.
const SPECIAL_PHRASES = [
  { keywords: ['niles canyon', 'niles', 'fremont', 'sunol', 'train of lights', 'christmas lights train'], stateId: 'CA', trainIndex: 0 },
  { keywords: ['roaring camp', 'santa cruz', 'felton'], stateId: 'CA', trainIndex: 2 },
  { keywords: ['skunk train', 'fort bragg'], stateId: 'CA', trainIndex: 3 },
  { keywords: ['railtown', 'jamestown'], stateId: 'CA', trainIndex: 4 },
  { keywords: ['napa', 'wine train'], stateId: 'CA', trainIndex: 5 },
  { keywords: ['sacramento', 'old sacramento'], stateId: 'CA', trainIndex: 1 },
  { keywords: ['polar express'], stateId: 'MI', trainIndex: 0 },
  { keywords: ['pere marquette', '1225', 'owosso'], stateId: 'MI', trainIndex: 0 },
  { keywords: ['grand canyon', 'williams'], stateId: 'AZ', trainIndex: 0 },
  { keywords: ['durango', 'silverton'], stateId: 'CO', trainIndex: 0 },
  { keywords: ['royal gorge'], stateId: 'CO', trainIndex: 1 },
  { keywords: ['strasburg', 'paradise express'], stateId: 'PA', trainIndex: 0 },
  { keywords: ['chicago', 'cta holiday', 'sleigh train'], stateId: 'IL', trainIndex: 1 },
  { keywords: ['smoky mountain', 'bryson'], stateId: 'NC', trainIndex: 0 },
  { keywords: ['santa train', 'appalachia'], stateId: 'KY', trainIndex: 0 },
  { keywords: ['north pole', 'santa'], stateId: 'AK', trainIndex: 0 },
]

function VoiceControl({ onSelectState }) {
  const [isListening, setIsListening] = useState(false)
  const [transcriptText, setTranscriptText] = useState('')
  const [feedbackMsg, setFeedbackMsg] = useState('')
  const [supported, setSupported] = useState(true)
  const recognitionRef = useRef(null)

  const matchSpeech = useCallback((spoken) => {
    const clean = spoken.toLowerCase().trim()

    // 1. Check special Christmas train / city phrases first
    for (const entry of SPECIAL_PHRASES) {
      if (entry.keywords.some(kw => clean.includes(kw))) {
        return { stateId: entry.stateId, trainIndex: entry.trainIndex }
      }
    }

    // 2. Match any state name, capital, train name, or city
    for (const state of statesData) {
      if (clean.includes(state.stateName.toLowerCase()) || clean.includes(state.capital.toLowerCase())) {
        return { stateId: state.id, trainIndex: 0 }
      }
      for (let i = 0; i < state.trains.length; i++) {
        const t = state.trains[i]
        if (clean.includes(t.name.toLowerCase()) || (t.city && clean.includes(t.city.split(',')[0].toLowerCase()))) {
          return { stateId: state.id, trainIndex: i }
        }
      }
    }
    return null
  }, [])

  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition
    if (!SpeechRecognition) {
      setSupported(false)
      return
    }

    const recognition = new SpeechRecognition()
    recognition.lang = 'en-US'
    recognition.interimResults = false
    recognition.maxAlternatives = 3

    recognition.onstart = () => {
      setIsListening(true)
      setFeedbackMsg('Listening... Say a state or train!')
    }

    recognition.onresult = (event) => {
      let matched = null
      let firstHeard = ''

      for (let i = 0; i < event.results[0].length; i++) {
        const alt = event.results[0][i].transcript
        if (i === 0) firstHeard = alt
        matched = matchSpeech(alt)
        if (matched) break
      }

      setTranscriptText(firstHeard)
      if (matched) {
        soundFX.playSleighBell()
        const st = statesData.find(s => s.id === matched.stateId)
        setFeedbackMsg(`🚂 Flying to ${st?.stateName || matched.stateId}!`)
        onSelectState(matched.stateId, matched.trainIndex)
      } else {
        setFeedbackMsg(`Heard "${firstHeard}" — try "Niles Canyon" or "Colorado"!`)
      }
    }

    recognition.onerror = () => {
      setIsListening(false)
      setFeedbackMsg('Tap mic & say a state name!')
    }

    recognition.onend = () => {
      setIsListening(false)
    }

    recognitionRef.current = recognition
  }, [matchSpeech, onSelectState])

  if (!supported) return null

  const toggleListen = () => {
    soundFX.playClick()
    if (!recognitionRef.current) return
    if (isListening) {
      recognitionRef.current.stop()
    } else {
      setTranscriptText('')
      try {
        recognitionRef.current.start()
      } catch {
        setIsListening(false)
      }
    }
  }

  return (
    <div className="flex items-center space-x-2">
      <button
        onClick={toggleListen}
        className={`font-extrabold text-xs sm:text-sm px-3.5 py-1.5 rounded-full shadow-md border-2 flex items-center space-x-1.5 cursor-pointer transition active:scale-95 ${
          isListening
            ? 'bg-amber-400 text-amber-950 border-white animate-pulse'
            : 'bg-white/95 hover:bg-white text-red-700 border-amber-300'
        }`}
        title="Tap & say a state or Christmas train name!"
      >
        <span>{isListening ? '🎙️' : '🎤'}</span>
        <span>{isListening ? 'Listening...' : 'Say a State!'}</span>
      </button>

      {(feedbackMsg || transcriptText) && (
        <span className="text-xs font-bold text-white/95 bg-black/25 px-2.5 py-1 rounded-full hidden 2xl:inline truncate max-w-[200px]">
          {feedbackMsg}
        </span>
      )}
    </div>
  )
}

export default VoiceControl
