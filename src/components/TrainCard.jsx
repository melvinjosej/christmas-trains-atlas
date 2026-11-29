import { useState, useEffect, useRef } from 'react'
import { soundFX } from '../utils/soundEffects'

function TrainCard({ train, stateInfo, index = 0 }) {
  const [imgLoading, setImgLoading] = useState(true)
  const [imgError, setImgError] = useState(false)
  const [prevPhotoUrl, setPrevPhotoUrl] = useState(train?.photoUrl)
  const [speakingFactIndex, setSpeakingFactIndex] = useState(null)
  const [isMuted, setIsMuted] = useState(() => {
    return localStorage.getItem('christmas-trains-muted') === 'true'
  })
  const imgRef = useRef(null)

  if (train?.photoUrl !== prevPhotoUrl) {
    setPrevPhotoUrl(train?.photoUrl)
    setImgLoading(true)
    setImgError(false)
    if (speakingFactIndex !== null) {
      setSpeakingFactIndex(null)
    }
  }

  const cleanTextForSpeech = (text) => {
    return text
      .replace(/[\uE000-\uF8FF]|\uD83C[\uDC00-\uDFFF]|\uD83D[\uDC00-\uDFFF]|[\u2011-\u26FF]|\uD83E[\uDC00-\uDFFF]/g, '')
      .replace(/\s+/g, ' ')
      .trim()
  }

  // Narrate train intro & facts automatically when unmuted
  useEffect(() => {
    if (isMuted || !train) {
      window.speechSynthesis?.cancel()
      return
    }

    const stateIntro = stateInfo ? `${stateInfo.stateName}! ` : ''
    const cityPart = train.city ? `In ${train.city}, ` : ''
    const introText = `${stateIntro}${cityPart}meet the ${train.name}!`
    const factsText = train.funFacts ? train.funFacts.join('. ') : ''
    const cleanScript = cleanTextForSpeech(`${introText} ${factsText}`)

    window.speechSynthesis?.cancel()

    const timer = setTimeout(() => {
      if (!window.speechSynthesis) return
      const utterance = new SpeechSynthesisUtterance(cleanScript)
      utterance.lang = 'en-US'
      utterance.rate = 0.88
      utterance.pitch = 1.1
      utterance.onend = () => setSpeakingFactIndex(null)
      utterance.onerror = () => setSpeakingFactIndex(null)
      window.speechSynthesis.speak(utterance)
    }, 60)

    return () => {
      clearTimeout(timer)
      window.speechSynthesis?.cancel()
    }
  }, [train, stateInfo, index, isMuted])

  if (!train) return null

  const toggleMute = () => {
    soundFX.playClick()
    const nextMuteState = !isMuted
    setIsMuted(nextMuteState)
    localStorage.setItem('christmas-trains-muted', String(nextMuteState))
    if (nextMuteState) {
      window.speechSynthesis?.cancel()
      setSpeakingFactIndex(null)
    }
  }

  const handleBlowWhistle = () => {
    soundFX.playWhistle()
  }

  const handleRingBells = () => {
    soundFX.playJingleBells()
  }

  const handleSpeakFact = (factText, idx) => {
    soundFX.playClick()
    if (isMuted || !window.speechSynthesis) return
    window.speechSynthesis.cancel()
    setSpeakingFactIndex(idx)

    const utterance = new SpeechSynthesisUtterance(cleanTextForSpeech(factText))
    utterance.lang = 'en-US'
    utterance.rate = 0.88
    utterance.pitch = 1.1
    utterance.onend = () => setSpeakingFactIndex(null)
    utterance.onerror = () => setSpeakingFactIndex(null)
    window.speechSynthesis.speak(utterance)
  }

  return (
    <div className="w-full h-full flex flex-col bg-white rounded-3xl shadow-lg border-4 border-red-100 overflow-hidden font-kids min-h-0">
      {/* TRAIN PHOTO CONTAINER */}
      <div className="w-full h-[44%] bg-slate-900 relative overflow-hidden group shrink-0 flex items-center justify-center">
        {imgLoading && !imgError && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-200 text-slate-500 z-10">
            <span className="text-4xl animate-spin mb-2">❄️</span>
            <div className="font-bold animate-pulse">Loading Real Train Photo...</div>
          </div>
        )}

        {imgError && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-red-50 p-4 text-center z-10 select-none">
            <span className="text-6xl mb-2 animate-bounce">🚂</span>
            <div className="font-black text-red-800 text-xl">Photo didn&apos;t load!</div>
            <div className="text-sm text-red-600 font-medium mt-1">
              Check connection to view this Christmas train photo!
            </div>
          </div>
        )}

        <img
          ref={(node) => {
            imgRef.current = node
            if (node && node.complete && node.naturalWidth > 0) {
              setImgLoading(false)
            }
          }}
          src={train.photoUrl}
          alt={train.name}
          loading="lazy"
          referrerPolicy="no-referrer"
          onLoad={() => setImgLoading(false)}
          onError={() => {
            setImgLoading(false)
            setImgError(true)
          }}
          className={`w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 ${
            imgLoading || imgError ? 'opacity-0' : 'opacity-100'
          }`}
        />

        {/* Subtle dark gradient at bottom so badges stay super legible */}
        <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/75 via-black/30 to-transparent pointer-events-none" />

        {/* Train Type Badge Overlay */}
        {!imgError && (
          <div className="absolute bottom-2.5 left-3 bg-black/75 backdrop-blur-md text-white font-bold text-xs sm:text-sm px-3.5 py-1 rounded-full shadow-md tracking-wide z-20 max-w-[65%] truncate border border-white/20">
            {train.type}
          </div>
        )}

        {/* City Badge Top-Left */}
        {!imgError && train.city && (
          <div className="absolute top-2.5 left-3 bg-red-600/95 backdrop-blur-sm text-white px-3 py-1 rounded-full font-black text-xs sm:text-sm border-2 border-amber-300 shadow-md z-20 flex items-center space-x-1">
            <span>📍</span>
            <span>{train.city}</span>
          </div>
        )}

        {/* Season Badge Top-Right */}
        {!imgError && train.season && (
          <div className="absolute top-2.5 right-3 bg-emerald-700/95 backdrop-blur-sm text-white px-3 py-1 rounded-full font-black text-xs border-2 border-emerald-300 shadow-md z-20 flex items-center space-x-1">
            <span>🗓️</span>
            <span>{train.season}</span>
          </div>
        )}
      </div>

      {/* TRAIN DETAILS & FUN FACTS */}
      <div className="flex-1 p-4 flex flex-col min-h-0 overflow-y-auto no-scrollbar bg-gradient-to-b from-white to-red-50/30">
        {/* Train Name Title + Interactive Festive Sound Buttons */}
        <div className="flex items-center justify-between border-b-4 border-red-200 pb-2 mb-2.5 shrink-0 gap-1.5">
          <h3
            className="text-lg sm:text-xl font-black text-slate-800 leading-tight flex-1 line-clamp-2"
            title={train.name}
          >
            {train.name}
          </h3>

          {/* Steam Whistle Button */}
          <button
            onClick={handleBlowWhistle}
            className="bg-amber-400 hover:bg-amber-300 active:scale-90 text-amber-950 font-black text-xs sm:text-sm px-2.5 py-1.5 rounded-full border-2 border-amber-500 shadow-sm flex items-center space-x-1 cursor-pointer transition shrink-0"
            title="Blow Christmas Train Whistle!"
          >
            <span>🚂</span>
            <span className="hidden sm:inline">Choo!</span>
          </button>

          {/* Jingle Bells Button */}
          <button
            onClick={handleRingBells}
            className="bg-red-500 hover:bg-red-400 active:scale-90 text-white font-black text-xs sm:text-sm px-2.5 py-1.5 rounded-full border-2 border-red-300 shadow-sm flex items-center space-x-1 cursor-pointer transition shrink-0"
            title="Ring Jingle Bells!"
          >
            <span>🔔</span>
            <span className="hidden sm:inline">Jingle!</span>
          </button>

          {/* Mute / Unmute Narrator Toggle */}
          <button
            onClick={toggleMute}
            className={`text-lg p-1.5 rounded-full cursor-pointer transition active:scale-90 border-2 shadow-sm shrink-0 ${
              isMuted
                ? 'bg-rose-50 border-rose-200 hover:bg-rose-100 text-rose-700'
                : 'bg-emerald-50 border-emerald-200 hover:bg-emerald-100 text-emerald-700 animate-bounce-slow'
            }`}
            title={isMuted ? 'Unmute narrator' : 'Mute narrator'}
          >
            {isMuted ? '🔇' : '🔊'}
          </button>
        </div>

        {/* Festive Highlight Pills (Cocoa, Pajamas, Lights, Santa, etc.) */}
        {train.highlights && train.highlights.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-3 shrink-0">
            {train.highlights.map((hl, i) => (
              <span
                key={i}
                className="bg-amber-100 text-amber-950 border border-amber-300 text-xs font-extrabold px-2.5 py-0.5 rounded-full"
              >
                {hl}
              </span>
            ))}
          </div>
        )}

        {/* Tap-to-Hear Fun Facts List */}
        <div className="flex-1 space-y-2.5 overflow-y-auto no-scrollbar pr-1">
          {train.funFacts && train.funFacts.map((fact, idx) => {
            const badgeColors = [
              'bg-red-50 border-red-400 text-red-950 hover:bg-red-100/80',
              'bg-emerald-50 border-emerald-500 text-emerald-950 hover:bg-emerald-100/80',
              'bg-amber-50 border-amber-400 text-amber-950 hover:bg-amber-100/80',
              'bg-sky-50 border-sky-400 text-sky-950 hover:bg-sky-100/80',
            ]
            const colorClass = badgeColors[idx % badgeColors.length]
            const isSpeakingThis = speakingFactIndex === idx

            return (
              <div
                key={idx}
                onClick={() => handleSpeakFact(fact, idx)}
                className={`p-3 rounded-2xl border-l-8 shadow-sm font-semibold text-sm sm:text-base leading-relaxed transform transition duration-200 cursor-pointer flex items-start space-x-2.5 ${colorClass} ${
                  isSpeakingThis ? 'ring-4 ring-amber-400 scale-[1.01]' : ''
                }`}
                title="Tap to hear this fun fact!"
              >
                <span className="text-lg shrink-0 mt-0.5">
                  {isSpeakingThis ? '🔊' : idx === 0 ? '🎄' : idx === 1 ? '⭐' : idx === 2 ? '🎁' : '❄️'}
                </span>
                <span>{fact}</span>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default TrainCard
