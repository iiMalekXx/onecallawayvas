'use client'

import { m, useInView } from 'framer-motion'
import { useRef, useState, useEffect, createContext, useContext } from 'react'

// Global context to manage playing state across all audio players
const AudioPlayerContext = createContext<{
  currentlyPlayingRef: React.MutableRefObject<HTMLAudioElement | null>
}>({ currentlyPlayingRef: { current: null } })

const callRecordings = [
  {
    id: 1,
    title: 'Listen to Max',
    duration: '3:45',
    category: 'Real Call',
    description: 'Professional VA handling a real estate inquiry with confidence and expertise',
    audioUrl: '/recordings/Michael Brady.mp3',
    date: 'Recent',
    result: 'Deal Qualified'
  },
  {
    id: 2,
    title: 'Listen To Kevin',
    duration: '4:12',
    category: 'Real Call',
    description: 'Expert communication demonstrating objection handling and relationship building',
    audioUrl: '/recordings/Burt Cappleman.mp3',
    date: 'Recent',
    result: 'Deal Qualified'
  },
  {
    id: 3,
    title: 'Listen To Michael',
    duration: '3:28',
    category: 'Real Call',
    description: 'Skilled VA showcasing professional approach to prospect qualification',
    audioUrl: '/recordings/Nancy White.mp3',
    date: 'Recent',
    result: 'Follow-up Scheduled'
  },
  {
    id: 4,
    title: 'Listen To Judy',
    duration: '4:35',
    category: 'Real Call',
    description: 'Professional VA demonstrating excellent communication and deal qualification skills',
    audioUrl: '/recordings/Joseph Cannistra.mp3',
    date: 'Recent',
    result: 'Deal Qualified'
  }
]

interface CallRecordingCardProps {
  recording: typeof callRecordings[0]
  index: number
}

function CallRecordingCard({ recording, index }: CallRecordingCardProps) {
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const progressBarRef = useRef<HTMLDivElement | null>(null)
  const { currentlyPlayingRef } = useContext(AudioPlayerContext)

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    const handleLoadedMetadata = () => {
      const dur = audio.duration
      if (dur && !isNaN(dur) && isFinite(dur)) {
        setDuration(dur)
      }
    }

    const handleLoadedData = () => {
      const dur = audio.duration
      if (dur && !isNaN(dur) && isFinite(dur)) {
        setDuration(dur)
      }
    }

    const handleCanPlay = () => {
      const dur = audio.duration
      if (dur && !isNaN(dur) && isFinite(dur)) {
        setDuration(dur)
      }
    }

    const handleTimeUpdate = () => {
      setCurrentTime(audio.currentTime || 0)
    }

    const handleEnded = () => {
      setIsPlaying(false)
      setCurrentTime(0)
      if (currentlyPlayingRef.current === audio) {
        currentlyPlayingRef.current = null
      }
    }

    const handlePause = () => {
      setIsPlaying(false)
    }

    const handlePlay = () => {
      setIsPlaying(true)
    }

    audio.addEventListener('loadedmetadata', handleLoadedMetadata)
    audio.addEventListener('loadeddata', handleLoadedData)
    audio.addEventListener('canplay', handleCanPlay)
    audio.addEventListener('timeupdate', handleTimeUpdate)
    audio.addEventListener('ended', handleEnded)
    audio.addEventListener('pause', handlePause)
    audio.addEventListener('play', handlePlay)

    // Force load metadata
    audio.load()

    return () => {
      audio.removeEventListener('loadedmetadata', handleLoadedMetadata)
      audio.removeEventListener('loadeddata', handleLoadedData)
      audio.removeEventListener('canplay', handleCanPlay)
      audio.removeEventListener('timeupdate', handleTimeUpdate)
      audio.removeEventListener('ended', handleEnded)
      audio.removeEventListener('pause', handlePause)
      audio.removeEventListener('play', handlePlay)
    }
  }, [currentlyPlayingRef])

  const togglePlay = async () => {
    if (!audioRef.current) return

    try {
      if (isPlaying) {
        audioRef.current.pause()
      } else {
        // Pause any currently playing audio
        if (currentlyPlayingRef.current && currentlyPlayingRef.current !== audioRef.current) {
          currentlyPlayingRef.current.pause()
        }
        
        // Play this audio
        await audioRef.current.play()
        currentlyPlayingRef.current = audioRef.current
      }
    } catch (error) {
      console.error('Error playing audio:', error)
      setIsPlaying(false)
    }
  }

  const handleSeek = (e: React.MouseEvent<HTMLDivElement> | React.TouchEvent<HTMLDivElement>) => {
    if (!audioRef.current || !progressBarRef.current || duration === 0) return
    
    const bounds = progressBarRef.current.getBoundingClientRect()
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX
    const x = clientX - bounds.left
    const percentage = Math.max(0, Math.min(1, x / bounds.width))
    const newTime = percentage * duration
    
    audioRef.current.currentTime = newTime
    setCurrentTime(newTime)
  }

  const handleProgressBarMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    handleSeek(e)
    
    const handleMouseMove = (moveEvent: MouseEvent) => {
      if (!audioRef.current || !progressBarRef.current || duration === 0) return
      const bounds = progressBarRef.current.getBoundingClientRect()
      const x = moveEvent.clientX - bounds.left
      const percentage = Math.max(0, Math.min(1, x / bounds.width))
      const newTime = percentage * duration
      audioRef.current.currentTime = newTime
      setCurrentTime(newTime)
    }

    const handleMouseUp = () => {
      document.removeEventListener('mousemove', handleMouseMove)
      document.removeEventListener('mouseup', handleMouseUp)
    }

    document.addEventListener('mousemove', handleMouseMove)
    document.addEventListener('mouseup', handleMouseUp)
  }

  const formatTime = (time: number, isRemaining: boolean = false) => {
    if (isNaN(time) || time === 0) return isRemaining ? '-0:00' : '0:00'
    const minutes = Math.floor(Math.abs(time) / 60)
    const seconds = Math.floor(Math.abs(time) % 60)
    const timeStr = `${minutes}:${seconds.toString().padStart(2, '0')}`
    return isRemaining ? `-${timeStr}` : timeStr
  }

  const remainingTime = duration > 0 ? duration - currentTime : 0
  const progress = duration > 0 ? (currentTime / duration) * 100 : 0

  return (
    <m.div
      className="relative h-full"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{ duration: 0.25, delay: index * 0.05 }}
    >
      <m.div
        className="h-full bg-gradient-to-br from-white to-purple-50 rounded-3xl p-6 shadow-xl hover:shadow-2xl transition-all duration-300 border-2 border-purple-100"
        whileHover={{ y: -8, scale: 1.02 }}
      >
        {/* Title */}
        <h3 className="text-xl font-bold text-gray-900 mb-3 leading-tight">
          {recording.title}
        </h3>

        {/* Description */}
        <p className="text-sm text-gray-600 mb-5 leading-relaxed">
          {recording.description}
        </p>

        {/* Audio Player */}
        <audio ref={audioRef} src={recording.audioUrl} preload="metadata" />
        <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-2xl p-5 border-2 border-purple-200/50 shadow-inner">
          <div className="flex items-center space-x-4">
            <m.button
              onClick={togglePlay}
              className="w-14 h-14 bg-gradient-to-r from-purple-500 to-pink-600 rounded-full flex items-center justify-center text-white shadow-lg flex-shrink-0"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <span className="text-2xl">{isPlaying ? '⏸' : '▶️'}</span>
            </m.button>
            <div className="flex-1">
              <div
                ref={progressBarRef}
                className="w-full bg-gray-300/50 rounded-full h-2.5 cursor-pointer shadow-inner relative overflow-hidden"
                onMouseDown={handleProgressBarMouseDown}
                onClick={handleSeek}
              >
                <m.div
                  className="bg-gradient-to-r from-purple-500 to-pink-600 h-full rounded-full shadow-md absolute top-0 left-0"
                  style={{ width: `${progress}%` }}
                >
                  {progress > 0 && (
                    <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3.5 h-3.5 bg-white rounded-full shadow-lg border-2 border-purple-500"></div>
                  )}
                </m.div>
              </div>
              <div className="flex justify-between text-xs text-gray-600 mt-2 font-semibold">
                <span>{formatTime(currentTime)}</span>
                <span>{formatTime(remainingTime, true)}</span>
              </div>
            </div>
          </div>
        </div>
      </m.div>
    </m.div>
  )
}

export default function CallRecordings() {
  const containerRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(containerRef, { once: true, amount: 0.05 })
  const currentlyPlayingRef = useRef<HTMLAudioElement | null>(null)

  return (
    <AudioPlayerContext.Provider value={{ currentlyPlayingRef }}>
      <div ref={containerRef} className="relative py-24 lg:py-32 overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0">
          <m.div
            className="absolute top-1/3 right-1/4 w-96 h-96 bg-gradient-radial from-purple-400/20 via-pink-400/10 to-transparent rounded-full blur-3xl"
            animate={{
              x: [0, -100, 50, 0],
              y: [0, 50, -25, 0],
              scale: [1, 1.1, 0.95, 1],
            }}
            transition={{ duration: 14, repeat: Infinity, ease: "linear" }}
          />
          <m.div
            className="absolute bottom-1/4 left-1/4 w-80 h-80 bg-gradient-radial from-blue-400/15 via-purple-400/10 to-transparent rounded-full blur-3xl"
            animate={{
              x: [0, 80, -40, 0],
              y: [0, -60, 30, 0],
              scale: [1, 0.9, 1.05, 1],
            }}
            transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <m.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.3 }}
          >
            <m.div
              className="inline-flex items-center space-x-2 bg-gradient-to-r from-purple-500/20 to-pink-500/20 backdrop-blur-sm rounded-full px-6 py-3 mb-6 border border-purple-300/30"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.25, delay: 0.05 }}
            >
              <span className="text-white text-sm font-bold uppercase tracking-wide">
                🎧 Real Call Recordings
              </span>
            </m.div>
            
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 drop-shadow-2xl">
              Listen to Your{' '}
              <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-purple-500 bg-clip-text text-transparent">
                Future VAs
              </span>
            </h2>
            <p className="text-xl text-white/90 max-w-3xl mx-auto leading-relaxed">
              Hear the professionalism and expertise of our trained VAs in real conversations. These are actual call recordings showcasing their skills.
            </p>
          </m.div>

          {/* Call Recordings Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            {callRecordings.map((recording, index) => (
              <CallRecordingCard
                key={recording.id}
                recording={recording}
                index={index}
              />
            ))}
          </div>

          {/* Bottom CTA Section */}
          <m.div
            className="text-center mt-16"
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1, delay: 0.8 }}
          >
            <div className="relative bg-gradient-to-br from-white via-purple-50 to-pink-50 rounded-3xl p-12 shadow-2xl border-2 border-purple-100 overflow-hidden">
              {/* Background decoration */}
              <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-bl from-purple-200/40 to-transparent rounded-bl-full"></div>
              <div className="absolute bottom-0 left-0 w-32 h-32 bg-gradient-to-tr from-pink-200/40 to-transparent rounded-tr-full"></div>
              
              <div className="relative z-10">
                <m.div
                  className="inline-flex items-center space-x-2 bg-gradient-to-r from-purple-500 to-pink-600 text-white rounded-full px-6 py-3 mb-6 shadow-lg"
                  whileHover={{ scale: 1.05 }}
                >
                  <span className="text-sm font-bold">🎙️ Professional Cold Calling</span>
                </m.div>
                
                <h3 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                  Experience the Difference
                </h3>
                <p className="text-gray-700 text-lg mb-8 leading-relaxed max-w-3xl mx-auto">
                  Our VAs are trained by active wholesalers who understand the deal game. From cold outreach to objection handling, they represent your brand with expertise and consistency.
                </p>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                  <div className="bg-white rounded-2xl p-6 shadow-lg border border-purple-100">
                    <div className="text-4xl mb-3">🎯</div>
                    <h4 className="font-bold text-gray-900 mb-2">Trained by Wholesalers</h4>
                    <p className="text-sm text-gray-600">VAs trained by active real estate professionals</p>
                  </div>
                  <div className="bg-white rounded-2xl p-6 shadow-lg border border-purple-100">
                    <div className="text-4xl mb-3">📊</div>
                    <h4 className="font-bold text-gray-900 mb-2">Proven Scripts</h4>
                    <p className="text-sm text-gray-600">Battle-tested scripts that convert prospects to leads</p>
                  </div>
                  <div className="bg-white rounded-2xl p-6 shadow-lg border border-purple-100">
                    <div className="text-4xl mb-3">✨</div>
                    <h4 className="font-bold text-gray-900 mb-2">Quality Assurance</h4>
                    <p className="text-sm text-gray-600">Every call monitored for excellence and compliance</p>
                  </div>
                </div>

                <m.button
                  onClick={() => {
                    const contactSection = document.querySelector('#contact')
                    contactSection?.scrollIntoView({ behavior: 'smooth' })
                  }}
                  className="bg-gradient-to-r from-purple-500 to-pink-600 text-white px-8 py-4 rounded-full font-bold text-lg shadow-xl"
                  whileHover={{ 
                    scale: 1.05, 
                    boxShadow: "0 25px 50px rgba(168, 85, 247, 0.4)" 
                  }}
                  whileTap={{ scale: 0.95 }}
                >
                  🚀 Get Started with Your Future VAs
                </m.button>
              </div>
            </div>
          </m.div>
        </div>
      </div>
    </AudioPlayerContext.Provider>
  )
}
