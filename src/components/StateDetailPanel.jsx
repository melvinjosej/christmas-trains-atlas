import { useState, useEffect } from 'react'
import TrainCard from './TrainCard'
import { soundFX } from '../utils/soundEffects'

function StateDetailPanel({ stateInfo, initialTrainIndex = 0, onClose }) {
  const trains = stateInfo.trains || []
  const totalTrains = trains.length
  const safeInitial = initialTrainIndex >= 0 && initialTrainIndex < totalTrains ? initialTrainIndex : 0

  const [activeTrainIndex, setActiveTrainIndex] = useState(safeInitial)
  const [prevStateId, setPrevStateId] = useState(stateInfo?.id)

  if (stateInfo?.id !== prevStateId) {
    setPrevStateId(stateInfo?.id)
    setActiveTrainIndex(safeInitial)
  }

  useEffect(() => {
    setActiveTrainIndex(safeInitial)
  }, [safeInitial, stateInfo?.id])

  const handlePrev = () => {
    soundFX.playClick()
    setActiveTrainIndex((prev) => (prev === 0 ? totalTrains - 1 : prev - 1))
  }

  const handleNext = () => {
    soundFX.playClick()
    setActiveTrainIndex((prev) => (prev === totalTrains - 1 ? 0 : prev + 1))
  }

  const currentTrain = trains[activeTrainIndex]

  return (
    <div className="w-full h-full flex flex-col bg-slate-50 relative font-kids">
      {/* TOP BANNER CARD: State Name, Emoji, Nickname & Capital */}
      <div className="bg-gradient-to-r from-red-600 via-rose-600 to-emerald-700 text-white p-4 shadow-md select-none shrink-0 relative">
        <button
          onClick={() => { soundFX.playClick(); onClose(); }}
          className="absolute right-3 top-3 bg-white/20 hover:bg-white/30 active:scale-90 text-white rounded-full w-12 h-12 flex items-center justify-center text-2xl shadow-md font-bold border-2 border-white transition cursor-pointer"
          title="Close"
        >
          ✕
        </button>

        <div className="pr-14">
          <div className="text-3xl sm:text-4xl font-extrabold tracking-wide flex items-center space-x-2">
            <span>{stateInfo.badgeEmoji}</span>
            <span className="truncate">{stateInfo.stateName}</span>
            <span className="text-sm bg-amber-400 text-amber-950 font-black px-2.5 py-0.5 rounded-full shrink-0">
              {stateInfo.id}
            </span>
          </div>
          <div className="text-base sm:text-lg text-amber-100 mt-1 font-medium flex flex-wrap items-center gap-x-2">
            <span>⭐ Capital: <span className="font-bold text-white underline decoration-amber-400 decoration-4">{stateInfo.capital}</span></span>
            <span className="opacity-70">•</span>
            <span className="text-sm text-emerald-100 font-bold">{stateInfo.nickname}</span>
          </div>
        </div>
      </div>

      {/* CENTRAL WORKSPACE CAROUSEL AREA */}
      <div className="flex-1 flex flex-col p-4 overflow-hidden relative justify-center">
        {totalTrains === 0 ? (
          <div className="text-center text-slate-400 text-xl py-12">
            No Christmas trains cataloged for this state yet! 🧐
          </div>
        ) : (
          <div className="w-full flex-1 flex flex-col min-h-0">
            <div className="flex-1 min-h-0">
              <TrainCard train={currentTrain} stateInfo={stateInfo} index={activeTrainIndex} />
            </div>

            {/* CAROUSEL CONTROLS (When state has multiple Christmas trains) */}
            {totalTrains > 1 && (
              <div className="flex items-center justify-between mt-3 shrink-0 px-1 gap-2">
                <button
                  onClick={handlePrev}
                  className="bg-emerald-600 hover:bg-emerald-700 active:scale-90 text-white font-black text-base sm:text-lg px-5 py-2.5 rounded-2xl shadow-md border-b-4 border-emerald-800 transition select-none cursor-pointer"
                >
                  ◀ BACK
                </button>

                <div className="flex items-center space-x-2 select-none">
                  {trains.map((t, idx) => (
                    <button
                      key={t.id}
                      onClick={() => { soundFX.playClick(); setActiveTrainIndex(idx); }}
                      title={t.name}
                      className={`w-4 h-4 rounded-full transition-all duration-300 cursor-pointer ${
                        idx === activeTrainIndex
                          ? 'bg-red-600 scale-125 ring-2 ring-amber-400'
                          : 'bg-slate-300 hover:bg-slate-400'
                      }`}
                    />
                  ))}
                </div>

                <button
                  onClick={handleNext}
                  className="bg-emerald-600 hover:bg-emerald-700 active:scale-90 text-white font-black text-base sm:text-lg px-5 py-2.5 rounded-2xl shadow-md border-b-4 border-emerald-800 transition select-none cursor-pointer"
                >
                  NEXT ▶
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Count Indicator Badge */}
      {totalTrains > 1 && (
        <div className="absolute top-[86px] left-4 bg-amber-400 text-amber-950 font-black rounded-full px-4 py-0.5 text-xs shadow-sm border border-amber-500 z-10">
          Christmas Train {activeTrainIndex + 1} of {totalTrains} 🎄
        </div>
      )}
    </div>
  )
}

export default StateDetailPanel
