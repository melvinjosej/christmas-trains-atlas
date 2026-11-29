import { useState, useEffect, useCallback } from 'react'
import { statesData, getStateById, ALL_TRAINS_COUNT } from './data/christmasTrainsData'
import MapView from './components/MapView'
import StateDetailPanel from './components/StateDetailPanel'
import VoiceControl from './components/VoiceControl'
import TrainExplorerModal from './components/TrainExplorerModal'
import PassportModal from './components/PassportModal'
import QuizBanner from './components/QuizBanner'
import { soundFX } from './utils/soundEffects'
import './App.css'

function App() {
  const [selectedStateId, setSelectedStateId] = useState(null)
  const [selectedTrainIndex, setSelectedTrainIndex] = useState(0)
  const [isLandscape, setIsLandscape] = useState(true)
  const [isExplorerOpen, setIsExplorerOpen] = useState(false)
  const [isPassportOpen, setIsPassportOpen] = useState(false)
  const [isQuizActive, setIsQuizActive] = useState(false)
  const [snowEnabled, setSnowEnabled] = useState(true)

  // Passport visited states persisted in localStorage
  const [visitedStateIds, setVisitedStateIds] = useState(() => {
    try {
      const saved = localStorage.getItem('christmas-trains-passport')
      return saved ? JSON.parse(saved) : []
    } catch {
      return []
    }
  })

  // Monitor orientation for optimal iPad landscape experience
  useEffect(() => {
    const checkOrientation = () => {
      setIsLandscape(window.innerWidth > window.innerHeight)
    }
    checkOrientation()
    window.addEventListener('resize', checkOrientation)
    return () => window.removeEventListener('resize', checkOrientation)
  }, [])

  const currentState = getStateById(selectedStateId)

  const handleSelectState = useCallback((stateId, trainIdx = 0) => {
    if (!stateId) {
      setSelectedStateId(null)
      setSelectedTrainIndex(0)
      return
    }
    const state = getStateById(stateId)
    if (state) {
      setSelectedStateId(state.id)
      setSelectedTrainIndex(trainIdx)
      setVisitedStateIds(prev => {
        if (!prev.includes(state.id)) {
          const next = [...prev, state.id]
          try {
            localStorage.setItem('christmas-trains-passport', JSON.stringify(next))
          } catch {
            // ignore storage errors
          }
          return next
        }
        return prev
      })
    } else {
      setSelectedStateId(null)
      setSelectedTrainIndex(0)
    }
  }, [])

  // Press Escape to close modals or return to full USA map
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        if (isExplorerOpen) {
          setIsExplorerOpen(false)
          soundFX.playClick()
        } else if (isPassportOpen) {
          setIsPassportOpen(false)
          soundFX.playClick()
        } else if (selectedStateId) {
          soundFX.playClick()
          window.speechSynthesis?.cancel()
          handleSelectState(null)
        }
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [selectedStateId, isExplorerOpen, isPassportOpen, handleSelectState])

  // Surprise Me! Random Christmas Train Adventure
  const handleSurpriseMe = () => {
    soundFX.playWhistle()
    const unvisited = statesData.filter(s => !visitedStateIds.includes(s.id))
    const pool = unvisited.length > 0 ? unvisited : statesData
    const randomState = pool[Math.floor(Math.random() * pool.length)]
    const randomTrainIdx = Math.floor(Math.random() * randomState.trains.length)
    handleSelectState(randomState.id, randomTrainIdx)
  }

  const handleResetPassport = () => {
    setVisitedStateIds([])
    localStorage.removeItem('christmas-trains-passport')
  }

  return (
    <div className="relative w-full h-full bg-[#eff6ff] select-none flex flex-col">
      {/* iPad Landscape Orientation Alert Overlay */}
      {!isLandscape && (
        <div className="absolute inset-0 bg-gradient-to-b from-red-600 to-emerald-700 z-50 flex flex-col items-center justify-center text-center p-8">
          <div className="text-8xl mb-6 animate-bounce">🎄</div>
          <h1 className="text-4xl font-bold text-white mb-4 tracking-wide font-kids">
            Turn Your iPad Sideways, Jonah!
          </h1>
          <p className="text-2xl text-amber-100 font-kids">
            Rotate your screen to explore the magical USA Christmas Trains map! 🚂❄️
          </p>
        </div>
      )}

      {/* APPLICATION HEADER */}
      <header className="bg-gradient-to-r from-red-600 via-rose-600 to-emerald-700 px-4 py-3 shadow-md flex items-center justify-between shrink-0 gap-2 z-20 border-b-4 border-amber-300">
        {/* Left: App Brand Title */}
        <div
          onClick={() => { soundFX.playClick(); handleSelectState(null); }}
          className="flex items-center space-x-2 cursor-pointer group shrink-0"
          title="Return to Whole USA Map"
        >
          <span className="text-3xl sm:text-4xl group-hover:scale-110 transition-transform">🚂</span>
          <div>
            <h1 className="text-lg sm:text-2xl lg:text-3xl font-extrabold text-white tracking-wide drop-shadow-sm font-kids leading-none">
              JONAH&apos;S CHRISTMAS TRAINS! 🎄
            </h1>
          </div>
        </div>

        {/* Center: Voice Control on large screens */}
        <div className="hidden xl:flex flex-1 justify-center max-w-sm mx-2">
          <VoiceControl onSelectState={handleSelectState} />
        </div>

        {/* Right: Feature Action Buttons */}
        <div className="flex items-center space-x-2 shrink-0">
          {/* Snow Toggle */}
          <button
            onClick={() => { soundFX.playClick(); setSnowEnabled(s => !s); }}
            className={`font-extrabold text-xs sm:text-sm px-3 py-2 rounded-full shadow-md border-2 flex items-center space-x-1 cursor-pointer transition active:scale-95 ${
              snowEnabled
                ? 'bg-sky-100 border-white text-sky-900'
                : 'bg-white/25 border-white/40 text-white'
            }`}
            title={snowEnabled ? 'Turn Snow Off' : 'Make it Snow!'}
          >
            <span>❄️</span>
            <span className="hidden 2xl:inline">{snowEnabled ? 'Snow On' : 'Snow Off'}</span>
          </button>

          {/* Explore All Christmas Trains */}
          <button
            onClick={() => { soundFX.playClick(); setIsExplorerOpen(true); }}
            className="bg-white/95 hover:bg-white active:scale-95 text-red-800 font-extrabold text-xs sm:text-sm px-3.5 py-2 rounded-full shadow-md border-2 border-amber-300 flex items-center space-x-1.5 cursor-pointer transition"
            title={`Search & Filter All ${ALL_TRAINS_COUNT} USA Christmas Trains!`}
          >
            <span>🔍</span>
            <span className="hidden sm:inline">Explore ({ALL_TRAINS_COUNT})</span>
          </button>

          {/* Passport Button */}
          <button
            onClick={() => { soundFX.playClick(); setIsPassportOpen(true); }}
            className="bg-amber-400 hover:bg-amber-300 active:scale-95 text-amber-950 font-extrabold text-xs sm:text-sm px-3.5 py-2 rounded-full shadow-md border-2 border-white flex items-center space-x-1.5 cursor-pointer transition"
            title="View Jonah's Collected State Stamps!"
          >
            <span>🎫</span>
            <span className="hidden md:inline">Passport:</span>
            <span className="bg-white/85 text-amber-950 px-2 py-0.5 rounded-full text-xs font-black">
              {visitedStateIds.length}/{statesData.length} ⭐
            </span>
          </button>

          {/* Surprise Me! */}
          <button
            onClick={handleSurpriseMe}
            className="bg-emerald-500 hover:bg-emerald-400 active:scale-95 text-white font-extrabold text-xs sm:text-sm px-3.5 py-2 rounded-full shadow-md border-2 border-emerald-200 flex items-center space-x-1.5 cursor-pointer transition"
            title="Fly to a Random Christmas Train!"
          >
            <span>🎁</span>
            <span className="hidden lg:inline">Surprise Me!</span>
          </button>

          {/* Quiz Mode */}
          <button
            onClick={() => {
              soundFX.playClick()
              setIsQuizActive(!isQuizActive)
            }}
            className={`font-extrabold text-xs sm:text-sm px-3.5 py-2 rounded-full shadow-md border-2 flex items-center space-x-1.5 cursor-pointer transition active:scale-95 ${
              isQuizActive
                ? 'bg-amber-400 border-white text-amber-950 animate-pulse'
                : 'bg-sky-500 hover:bg-sky-400 border-sky-200 text-white'
            }`}
            title="Play Find the Christmas Train State Quiz!"
          >
            <span>🎅</span>
            <span className="hidden lg:inline">{isQuizActive ? 'Quiz Active' : 'Play Quiz'}</span>
          </button>

          {/* Return to Whole USA Map */}
          {selectedStateId && (
            <button
              onClick={() => { soundFX.playClick(); handleSelectState(null); }}
              className="bg-white hover:bg-amber-100 active:scale-95 text-red-700 text-xs sm:text-sm font-black px-3.5 py-2 rounded-full shadow-lg border-2 border-amber-300 transition cursor-pointer"
            >
              🇺🇸 All USA
            </button>
          )}
        </div>
      </header>

      {/* QUIZ MODE BANNER */}
      <QuizBanner
        isActive={isQuizActive}
        onClose={() => setIsQuizActive(false)}
        selectedStateId={selectedStateId}
        onSelectState={handleSelectState}
      />

      {/* MAIN SPLIT WORKSPACE LAYOUT */}
      <main className="flex-1 relative flex overflow-hidden">
        {/* Map Container */}
        <div className={`h-full transition-all duration-500 ease-in-out ${currentState ? 'w-[58%]' : 'w-full'}`}>
          <MapView
            selectedStateId={selectedStateId}
            onSelectState={handleSelectState}
            visitedStateIds={visitedStateIds}
            snowEnabled={snowEnabled}
          />
        </div>

        {/* Right Slide-Over Christmas Train Detail Panel */}
        <div
          className={`h-full absolute right-0 top-0 bottom-0 bg-white shadow-2xl transition-all duration-500 ease-in-out overflow-hidden border-l-8 border-red-500 z-20 flex ${
            currentState ? 'w-[42%] opacity-100 translate-x-0' : 'w-0 opacity-0 translate-x-full'
          }`}
        >
          {currentState && (
            <StateDetailPanel
              key={currentState.id}
              stateInfo={currentState}
              initialTrainIndex={selectedTrainIndex}
              onClose={() => handleSelectState(null)}
            />
          )}
        </div>
      </main>

      {/* FOOTER */}
      <footer className="bg-slate-100 px-4 py-1.5 text-center text-slate-600 text-xs sm:text-sm font-kids shrink-0 flex items-center justify-between border-t border-slate-200">
        <div className="flex items-center space-x-2">
          <span>Tap any golden state on the map to ride its Christmas trains! 🎄👆</span>
        </div>
        <div className="xl:hidden">
          <VoiceControl onSelectState={handleSelectState} />
        </div>
        <div className="font-bold text-red-700 hidden sm:block">
          Real Photos • All 50 US States • {ALL_TRAINS_COUNT} Christmas Trains 🚂❄️🔔
        </div>
      </footer>

      {/* EXPLORER MODAL */}
      <TrainExplorerModal
        isOpen={isExplorerOpen}
        onClose={() => setIsExplorerOpen(false)}
        onSelectState={handleSelectState}
      />

      {/* PASSPORT MODAL */}
      <PassportModal
        isOpen={isPassportOpen}
        onClose={() => setIsPassportOpen(false)}
        visitedIds={visitedStateIds}
        onSelectState={handleSelectState}
        onResetPassport={handleResetPassport}
      />
    </div>
  )
}

export default App
