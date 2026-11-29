import { useState, useEffect, useRef, useCallback, useMemo } from 'react'
import usMapUrl from '../assets/us_map.svg'
import { REGION_PRESETS, getStateById } from '../data/christmasTrainsData'
import { soundFX } from '../utils/soundEffects'

let cachedSvgRaw = null

// Pre-generated lightweight snowflakes for the festive snowfall toggle
const SNOWFLAKES = Array.from({ length: 28 }, (_, i) => ({
  id: i,
  left: `${(i * 37) % 98}%`,
  size: `${10 + (i % 4) * 5}px`,
  duration: `${7 + (i % 6) * 2.2}s`,
  delay: `${-((i * 1.7) % 12)}s`,
  char: i % 3 === 0 ? '❄️' : i % 3 === 1 ? '✦' : '•',
}))

function MapView({ selectedStateId, onSelectState, visitedStateIds = [], snowEnabled = true }) {
  const [svgRaw, setSvgRaw] = useState(() => cachedSvgRaw || '')
  const svgHtml = useMemo(() => ({ __html: svgRaw }), [svgRaw])
  const [loading, setLoading] = useState(() => !cachedSvgRaw)
  const [zoom, setZoom] = useState(1)
  const [pan, setPan] = useState({ x: 0, y: 0 })
  const [activeRegion, setActiveRegion] = useState('usa')
  const [hoveredStateId, setHoveredStateId] = useState(null)
  const [isDragging, setIsDragging] = useState(false)
  const dragStartRef = useRef({ x: 0, y: 0, panX: 0, panY: 0, hasMoved: false })

  const containerRef = useRef(null)
  const svgWrapperRef = useRef(null)

  // Fetch, normalize viewBox/id, and cache the US 50-state SVG
  useEffect(() => {
    if (cachedSvgRaw) return

    let cancelled = false
    fetch(usMapUrl)
      .then(res => {
        if (!res.ok) throw new Error('Failed to fetch US map SVG')
        return res.text()
      })
      .then(text => {
        if (cancelled) return
        // Ensure clean id and viewBox for fluid responsive scaling
        let normalized = text
        if (!normalized.includes('viewBox=')) {
          normalized = normalized.replace(
            '<svg ',
            '<svg id="us-christmas-map" viewBox="0 0 959 593" preserveAspectRatio="xMidYMid meet" '
          )
        } else if (!normalized.includes('id="us-christmas-map"')) {
          normalized = normalized.replace('<svg ', '<svg id="us-christmas-map" ')
        }
        cachedSvgRaw = normalized
        setSvgRaw(normalized)
        setLoading(false)
      })
      .catch(err => {
        if (cancelled) return
        console.error('Error loading US map SVG:', err)
        setLoading(false)
      })
    return () => {
      cancelled = true
    }
  }, [])

  // Mark visited states on the SVG
  useEffect(() => {
    if (!containerRef.current || !svgRaw) return
    const prevVisited = containerRef.current.querySelectorAll('.state-visited')
    prevVisited.forEach(el => el.classList.remove('state-visited'))
    visitedStateIds.forEach(code => {
      const els = containerRef.current.querySelectorAll(`svg#us-christmas-map .${code.toLowerCase()}`)
      els.forEach(el => el.classList.add('state-visited'))
    })
  }, [visitedStateIds, svgRaw])

  // Highlight selected state and smoothly zoom & pan to it
  useEffect(() => {
    if (!containerRef.current || !svgRaw) return

    const activePaths = containerRef.current.querySelectorAll('.state-selected')
    activePaths.forEach(el => el.classList.remove('state-selected'))

    const rafId = requestAnimationFrame(() => {
      if (!containerRef.current) return

      if (selectedStateId) {
        const codeLower = selectedStateId.toLowerCase()
        const targetElements = containerRef.current.querySelectorAll(
          `svg#us-christmas-map .${codeLower}, svg#us-christmas-map #${codeLower}`
        )

        let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity

        if (targetElements.length > 0) {
          targetElements.forEach(el => {
            el.classList.add('state-selected')
            if (el.tagName.toLowerCase() === 'g') {
              el.querySelectorAll('path').forEach(p => p.classList.add('state-selected'))
            }
            try {
              const bbox = el.getBBox()
              if (bbox && bbox.width > 0 && bbox.height > 0) {
                minX = Math.min(minX, bbox.x)
                minY = Math.min(minY, bbox.y)
                maxX = Math.max(maxX, bbox.x + bbox.width)
                maxY = Math.max(maxY, bbox.y + bbox.height)
              }
            } catch {
              // ignore getBBox errors
            }
          })
        }

        if (minX < Infinity && maxX > -Infinity) {
          const W = 959
          const H = 593
          const cx = (minX + maxX) / 2
          const cy = (minY + maxY) / 2
          const boxW = Math.max(maxX - minX, 24)
          const boxH = Math.max(maxY - minY, 24)

          const idealZoom = Math.min(W / (boxW * 2.5), H / (boxH * 2.5))
          const targetZoom = Math.min(Math.max(idealZoom, 1.8), 4.8)

          const normX = ((W / 2 - cx) / W) * 100
          const normY = ((H / 2 - cy) / H) * 100

          setZoom(targetZoom)
          setPan({ x: normX, y: normY })
          setActiveRegion('custom')
        }
      } else {
        setZoom(1)
        setPan({ x: 0, y: 0 })
        setActiveRegion('usa')
      }
    })

    return () => cancelAnimationFrame(rafId)
  }, [selectedStateId, svgRaw])

  const handleSelectRegion = useCallback((regionPreset) => {
    soundFX.playClick()
    setActiveRegion(regionPreset.id)
    setZoom(regionPreset.zoom)
    setPan({ x: regionPreset.x, y: regionPreset.y })
    if (regionPreset.id === 'usa' && selectedStateId) {
      onSelectState(null)
    }
  }, [selectedStateId, onSelectState])

  const handleZoomIn = () => {
    soundFX.playClick()
    setZoom(prev => Math.min(prev * 1.38, 6))
    setActiveRegion('custom')
  }

  const handleZoomOut = () => {
    soundFX.playClick()
    setZoom(prev => {
      const next = Math.max(prev / 1.38, 1)
      if (next === 1) setPan({ x: 0, y: 0 })
      return next
    })
    setActiveRegion('custom')
  }

  const handleResetView = useCallback(() => {
    soundFX.playClick()
    setZoom(1)
    setPan({ x: 0, y: 0 })
    setActiveRegion('usa')
    if (selectedStateId) {
      onSelectState(null)
    }
  }, [selectedStateId, onSelectState])

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape' && (selectedStateId || zoom > 1 || activeRegion !== 'usa')) {
        handleResetView()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [selectedStateId, zoom, activeRegion, handleResetView])

  const handlePointerDown = (e) => {
    if (zoom <= 1) return
    setIsDragging(true)
    dragStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      panX: pan.x,
      panY: pan.y,
      hasMoved: false
    }
  }

  const extractStateCode = (target) => {
    const targetPath = target?.closest?.('path')
    if (!targetPath) return null
    const cls = (targetPath.getAttribute('class') || '').toLowerCase()
    const tokens = cls.split(/\s+/)
    const stateCode = tokens.find(t =>
      t.length === 2 &&
      t !== 'dc' &&
      !['st', 'bg'].includes(t) &&
      getStateById(t.toUpperCase())
    )
    return stateCode ? stateCode.toUpperCase() : null
  }

  const handlePointerMove = (e) => {
    if (!isDragging) {
      const code = extractStateCode(e.target)
      if (code !== hoveredStateId) {
        setHoveredStateId(code)
      }
      return
    }
    if (zoom <= 1) return
    const dx = e.clientX - dragStartRef.current.x
    const dy = e.clientY - dragStartRef.current.y

    if (Math.abs(dx) > 5 || Math.abs(dy) > 5) {
      dragStartRef.current.hasMoved = true
    }

    if (containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect()
      const deltaXPercent = (dx / rect.width) * 100 / zoom
      const deltaYPercent = (dy / rect.height) * 100 / zoom
      const maxPan = 45
      setPan({
        x: Math.min(Math.max(dragStartRef.current.panX + deltaXPercent, -maxPan), maxPan),
        y: Math.min(Math.max(dragStartRef.current.panY + deltaYPercent, -maxPan), maxPan)
      })
    }
  }

  const handlePointerUp = () => {
    setIsDragging(false)
  }

  const handleMapClick = (e) => {
    if (dragStartRef.current.hasMoved) {
      dragStartRef.current.hasMoved = false
      return
    }
    const code = extractStateCode(e.target)
    if (code) {
      soundFX.playSleighBell()
      onSelectState(code)
    } else if (!e.target.closest('button')) {
      onSelectState(null)
    }
  }

  const hoveredState = hoveredStateId ? getStateById(hoveredStateId) : null

  if (loading) {
    return (
      <div className="w-full h-full bg-gradient-to-b from-sky-200 to-blue-100 flex flex-col items-center justify-center">
        <div className="text-6xl mb-4 animate-bounce">🎄</div>
        <div className="text-2xl font-bold text-red-700 font-kids animate-pulse">
          Unfolding Jonah&apos;s Christmas Train Map... 🚂❄️
        </div>
      </div>
    )
  }

  return (
    <div
      ref={containerRef}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerLeave={() => {
        handlePointerUp()
        setHoveredStateId(null)
      }}
      onClick={handleMapClick}
      className={`w-full h-full overflow-hidden relative bg-gradient-to-b from-[#dbeafe] via-[#e0f2fe] to-[#eff6ff] flex items-center justify-center select-none ${
        zoom > 1 ? (isDragging ? 'cursor-grabbing' : 'cursor-grab') : 'cursor-pointer'
      }`}
    >
      {/* Subtle festive snowflake backdrop */}
      {snowEnabled && (
        <div className="absolute inset-0 overflow-hidden pointer-events-none z-10">
          {SNOWFLAKES.map(flake => (
            <span
              key={flake.id}
              className="snowflake-drop"
              style={{
                left: flake.left,
                fontSize: flake.size,
                animationDuration: flake.duration,
                animationDelay: flake.delay,
              }}
            >
              {flake.char}
            </span>
          ))}
        </div>
      )}

      {/* Declarative selected-state glow */}
      {selectedStateId && (
        <style>{`
          svg#us-christmas-map .${selectedStateId.toLowerCase()},
          svg#us-christmas-map #${selectedStateId.toLowerCase()} {
            fill: #16a34a !important;
            stroke: #fef08a !important;
            stroke-width: 2.5px !important;
          }
        `}</style>
      )}

      {/* Transformable USA SVG Map */}
      <div
        ref={svgWrapperRef}
        className="w-full h-full p-4 sm:p-8 pb-16 flex items-center justify-center origin-center"
        style={{
          transform: `scale(${zoom}) translate(${pan.x}%, ${pan.y}%)`,
          transition: isDragging ? 'none' : 'transform 650ms cubic-bezier(0.22, 1, 0.36, 1)'
        }}
        dangerouslySetInnerHTML={svgHtml}
      />

      {/* FLOATING HOVER TOOLTIP PILL (Top-Center) */}
      {hoveredState && !isDragging && (
        <div className="absolute top-3 left-1/2 -translate-x-1/2 bg-white/95 backdrop-blur-md px-4 py-1.5 rounded-full shadow-lg border-2 border-red-400 flex items-center space-x-2 z-20 pointer-events-none animate-fade-in">
          <span className="text-xl">{hoveredState.badgeEmoji}</span>
          <span className="font-black text-slate-800 text-sm sm:text-base">
            {hoveredState.stateName}
          </span>
          <span className="bg-red-600 text-white text-xs font-extrabold px-2.5 py-0.5 rounded-full">
            {hoveredState.trains.length} {hoveredState.trains.length === 1 ? 'Train' : 'Trains'} 🚂
          </span>
        </div>
      )}

      {/* FLOATING TOP-LEFT ZOOM CONTROLS */}
      <div className="absolute top-4 left-4 flex flex-col space-y-2 z-20">
        <button
          onClick={(e) => { e.stopPropagation(); handleZoomIn(); }}
          className="w-11 h-11 bg-white/95 hover:bg-white active:scale-90 text-slate-800 rounded-2xl shadow-lg border-2 border-red-400 flex items-center justify-center text-2xl font-black cursor-pointer transition"
          title="Zoom In"
        >
          ➕
        </button>
        <button
          onClick={(e) => { e.stopPropagation(); handleZoomOut(); }}
          disabled={zoom <= 1}
          className={`w-11 h-11 rounded-2xl shadow-lg border-2 flex items-center justify-center text-2xl font-black transition ${
            zoom <= 1
              ? 'bg-slate-100/70 border-slate-300 text-slate-300 cursor-not-allowed'
              : 'bg-white/95 hover:bg-white active:scale-90 text-slate-800 border-red-400 cursor-pointer'
          }`}
          title="Zoom Out"
        >
          ➖
        </button>
        {zoom > 1 && (
          <button
            onClick={(e) => { e.stopPropagation(); handleResetView(); }}
            className="w-11 h-11 bg-amber-400 hover:bg-amber-300 active:scale-90 text-amber-950 rounded-2xl shadow-lg border-2 border-white flex items-center justify-center text-xl font-black cursor-pointer transition animate-bounce-slow"
            title="Reset Whole USA Map"
          >
            🇺🇸
          </button>
        )}
      </div>

      {/* FLOATING QUICK-JUMP TO NILES CANYON (JONAH'S FAVORITE!) */}
      {!selectedStateId && (
        <button
          onClick={(e) => {
            e.stopPropagation()
            soundFX.playJingleBells()
            onSelectState('CA', 0)
          }}
          className="absolute top-4 right-4 bg-gradient-to-r from-red-600 to-emerald-600 hover:from-red-500 hover:to-emerald-500 active:scale-95 text-white font-extrabold text-xs sm:text-sm px-3.5 py-2 rounded-full shadow-lg border-2 border-amber-300 flex items-center space-x-1.5 z-20 cursor-pointer transition"
          title="Jump straight to Niles Canyon Train of Lights in Fremont!"
        >
          <span className="animate-twinkle">✨</span>
          <span>Niles Canyon Lights!</span>
        </button>
      )}

      {/* FLOATING BOTTOM REGION QUICK-JUMP BAR */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="absolute bottom-3 left-1/2 -translate-x-1/2 bg-white/95 backdrop-blur-md px-3 py-1.5 rounded-full shadow-xl border-2 border-red-300 flex items-center space-x-1.5 z-20 max-w-[95%] overflow-x-auto no-scrollbar"
      >
        <span className="text-xs font-extrabold text-red-700 px-2 hidden sm:inline uppercase tracking-wider">
          Jump To:
        </span>
        {REGION_PRESETS.map((preset) => {
          const isActive = activeRegion === preset.id
          return (
            <button
              key={preset.id}
              onClick={() => handleSelectRegion(preset)}
              className={`px-3 py-1 rounded-full text-xs sm:text-sm font-bold transition whitespace-nowrap cursor-pointer ${
                isActive
                  ? 'bg-red-600 text-white shadow-sm scale-105'
                  : 'bg-slate-100 hover:bg-red-50 text-slate-700'
              }`}
            >
              {preset.label}
            </button>
          )
        })}
      </div>
    </div>
  )
}

export default MapView
