"use client"

import { useState, useRef, useEffect } from 'react'
import { Play, Pause, SkipBack, SkipForward, Volume2, VolumeX, Heart, Shuffle, Repeat, Music } from 'lucide-react'

// Dados de exemplo
const playlists = [
  { id: 1, name: 'Minhas Favoritas', count: 24 },
  { id: 2, name: 'Rock Clássico', count: 18 },
  { id: 3, name: 'Chill Vibes', count: 32 },
  { id: 4, name: 'Workout Mix', count: 15 },
  { id: 5, name: 'Jazz & Blues', count: 21 },
]

const songs = [
  { id: 1, title: 'Bohemian Rhapsody', artist: 'Queen', album: 'A Night at the Opera', duration: 354, cover: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=300&fit=crop' },
  { id: 2, title: 'Stairway to Heaven', artist: 'Led Zeppelin', album: 'Led Zeppelin IV', duration: 482, cover: 'https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=300&h=300&fit=crop' },
  { id: 3, title: 'Hotel California', artist: 'Eagles', album: 'Hotel California', duration: 391, cover: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=300&h=300&fit=crop' },
  { id: 4, title: 'Imagine', artist: 'John Lennon', album: 'Imagine', duration: 183, cover: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=300&h=300&fit=crop' },
  { id: 5, title: 'Sweet Child O Mine', artist: 'Guns N Roses', album: 'Appetite for Destruction', duration: 356, cover: 'https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=300&h=300&fit=crop' },
  { id: 6, title: 'Smells Like Teen Spirit', artist: 'Nirvana', album: 'Nevermind', duration: 301, cover: 'https://images.unsplash.com/photo-1498038432885-c6f3f1b912ee?w=300&h=300&fit=crop' },
]

export default function MusicPlayer() {
  const [currentSong, setCurrentSong] = useState(songs[0])
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [volume, setVolume] = useState(70)
  const [isMuted, setIsMuted] = useState(false)
  const [isLiked, setIsLiked] = useState(false)
  const [isShuffle, setIsShuffle] = useState(false)
  const [repeatMode, setRepeatMode] = useState(0) // 0: off, 1: all, 2: one
  const [selectedPlaylist, setSelectedPlaylist] = useState(playlists[0])
  
  const progressRef = useRef<HTMLDivElement>(null)

  // Simular progresso da música
  useEffect(() => {
    let interval: NodeJS.Timeout
    if (isPlaying) {
      interval = setInterval(() => {
        setCurrentTime(prev => {
          if (prev >= currentSong.duration) {
            handleNext()
            return 0
          }
          return prev + 1
        })
      }, 1000)
    }
    return () => clearInterval(interval)
  }, [isPlaying, currentSong])

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  const handlePlayPause = () => setIsPlaying(!isPlaying)

  const handleNext = () => {
    const currentIndex = songs.findIndex(s => s.id === currentSong.id)
    const nextIndex = (currentIndex + 1) % songs.length
    setCurrentSong(songs[nextIndex])
    setCurrentTime(0)
  }

  const handlePrevious = () => {
    if (currentTime > 3) {
      setCurrentTime(0)
    } else {
      const currentIndex = songs.findIndex(s => s.id === currentSong.id)
      const prevIndex = currentIndex === 0 ? songs.length - 1 : currentIndex - 1
      setCurrentSong(songs[prevIndex])
      setCurrentTime(0)
    }
  }

  const handleProgressClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (progressRef.current) {
      const rect = progressRef.current.getBoundingClientRect()
      const percent = (e.clientX - rect.left) / rect.width
      setCurrentTime(Math.floor(percent * currentSong.duration))
    }
  }

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newVolume = parseInt(e.target.value)
    setVolume(newVolume)
    if (newVolume > 0) setIsMuted(false)
  }

  const toggleMute = () => {
    setIsMuted(!isMuted)
  }

  const toggleRepeat = () => {
    setRepeatMode((repeatMode + 1) % 3)
  }

  return (
    <div className="flex h-screen bg-gradient-to-br from-purple-900 via-indigo-900 to-black text-white overflow-hidden">
      {/* Sidebar */}
      <aside className="w-64 bg-black/40 backdrop-blur-xl border-r border-purple-500/20 flex flex-col">
        <div className="p-6">
          <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent">
            SonicWave
          </h1>
          <p className="text-xs text-purple-300/60 mt-1">Feel the rhythm</p>
        </div>
        
        <nav className="flex-1 px-3 overflow-y-auto">
          <div className="mb-6">
            <h2 className="px-3 mb-2 text-xs font-semibold text-purple-300/70 uppercase tracking-wider">
              Playlists
            </h2>
            {playlists.map(playlist => (
              <button
                key={playlist.id}
                onClick={() => setSelectedPlaylist(playlist)}
                className={`w-full text-left px-3 py-2 rounded-lg transition-all duration-300 ${
                  selectedPlaylist.id === playlist.id
                    ? 'bg-gradient-to-r from-purple-600/50 to-pink-600/50 text-white shadow-lg shadow-purple-500/30'
                    : 'text-purple-200/70 hover:text-white hover:bg-purple-800/30'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Music className="w-5 h-5" />
                  <div className="flex-1 min-w-0">
                    <p className="font-medium truncate">{playlist.name}</p>
                    <p className="text-xs text-purple-300/50">{playlist.count} músicas</p>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col bg-gradient-to-b from-purple-800/20 to-transparent">
        {/* Header com playlist selecionada */}
        <div className="bg-gradient-to-b from-purple-600/30 via-pink-600/20 to-transparent p-8 backdrop-blur-sm">
          <div className="flex items-end gap-6">
            <div className="w-48 h-48 bg-gradient-to-br from-purple-500 via-pink-500 to-cyan-500 rounded-2xl shadow-2xl shadow-purple-500/50 flex items-center justify-center transform hover:scale-105 transition-transform duration-300">
              <Music className="w-24 h-24 text-white/90" />
            </div>
            <div>
              <p className="text-sm font-semibold uppercase text-purple-300">Playlist</p>
              <h1 className="text-6xl font-bold mb-4 bg-gradient-to-r from-purple-200 to-pink-200 bg-clip-text text-transparent">
                {selectedPlaylist.name}
              </h1>
              <p className="text-purple-300/80">{selectedPlaylist.count} músicas</p>
            </div>
          </div>
        </div>

        {/* Lista de músicas */}
        <div className="flex-1 overflow-y-auto px-8 py-4">
          <div className="space-y-1">
            {songs.map((song, index) => (
              <button
                key={song.id}
                onClick={() => {
                  setCurrentSong(song)
                  setCurrentTime(0)
                  setIsPlaying(true)
                }}
                className={`w-full flex items-center gap-4 p-3 rounded-lg transition-all duration-300 group ${
                  currentSong.id === song.id
                    ? 'bg-gradient-to-r from-purple-600/40 to-pink-600/40 shadow-lg shadow-purple-500/20'
                    : 'hover:bg-purple-800/20'
                }`}
              >
                <span className="w-6 text-purple-300/70 text-sm font-medium">
                  {currentSong.id === song.id && isPlaying ? (
                    <div className="flex gap-0.5 items-end h-4">
                      <div className="w-0.5 bg-gradient-to-t from-purple-400 to-pink-400 animate-pulse" style={{ height: '60%' }}></div>
                      <div className="w-0.5 bg-gradient-to-t from-purple-400 to-pink-400 animate-pulse" style={{ height: '100%', animationDelay: '0.2s' }}></div>
                      <div className="w-0.5 bg-gradient-to-t from-purple-400 to-pink-400 animate-pulse" style={{ height: '40%', animationDelay: '0.4s' }}></div>
                    </div>
                  ) : (
                    index + 1
                  )}
                </span>
                <img
                  src={song.cover}
                  alt={song.title}
                  className="w-12 h-12 rounded-lg object-cover shadow-md"
                />
                <div className="flex-1 text-left min-w-0">
                  <p className={`font-medium truncate ${
                    currentSong.id === song.id ? 'text-transparent bg-gradient-to-r from-purple-300 to-pink-300 bg-clip-text' : 'text-white'
                  }`}>
                    {song.title}
                  </p>
                  <p className="text-sm text-purple-300/70 truncate">{song.artist}</p>
                </div>
                <p className="text-sm text-purple-300/60 hidden sm:block">{song.album}</p>
                <p className="text-sm text-purple-300/70">{formatTime(song.duration)}</p>
              </button>
            ))}
          </div>
        </div>
      </main>

      {/* Player Controls - Fixed Bottom */}
      <div className="fixed bottom-0 left-0 right-0 bg-black/80 backdrop-blur-2xl border-t border-purple-500/30 px-4 py-3 shadow-2xl shadow-purple-500/20">
        <div className="flex items-center justify-between gap-4 max-w-screen-2xl mx-auto">
          {/* Current Song Info */}
          <div className="flex items-center gap-4 w-80">
            <img
              src={currentSong.cover}
              alt={currentSong.title}
              className="w-14 h-14 rounded-lg object-cover shadow-lg"
            />
            <div className="flex-1 min-w-0">
              <p className="font-medium truncate">{currentSong.title}</p>
              <p className="text-sm text-purple-300/70 truncate">{currentSong.artist}</p>
            </div>
            <button
              onClick={() => setIsLiked(!isLiked)}
              className="text-purple-300/70 hover:text-pink-400 transition-colors duration-300"
            >
              <Heart className={`w-5 h-5 ${isLiked ? 'fill-pink-400 text-pink-400' : ''}`} />
            </button>
          </div>

          {/* Playback Controls */}
          <div className="flex-1 max-w-2xl">
            <div className="flex items-center justify-center gap-4 mb-2">
              <button
                onClick={() => setIsShuffle(!isShuffle)}
                className={`transition-all duration-300 ${
                  isShuffle ? 'text-purple-400 scale-110' : 'text-purple-300/70 hover:text-white'
                }`}
              >
                <Shuffle className="w-4 h-4" />
              </button>
              <button
                onClick={handlePrevious}
                className="text-purple-300/70 hover:text-white transition-colors duration-300 hover:scale-110"
              >
                <SkipBack className="w-5 h-5 fill-current" />
              </button>
              <button
                onClick={handlePlayPause}
                className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center hover:scale-110 transition-all duration-300 shadow-lg shadow-purple-500/50"
              >
                {isPlaying ? (
                  <Pause className="w-6 h-6 text-white fill-current" />
                ) : (
                  <Play className="w-6 h-6 text-white fill-current ml-0.5" />
                )}
              </button>
              <button
                onClick={handleNext}
                className="text-purple-300/70 hover:text-white transition-colors duration-300 hover:scale-110"
              >
                <SkipForward className="w-5 h-5 fill-current" />
              </button>
              <button
                onClick={toggleRepeat}
                className={`transition-all duration-300 ${
                  repeatMode > 0 ? 'text-purple-400 scale-110' : 'text-purple-300/70 hover:text-white'
                }`}
              >
                <Repeat className="w-4 h-4" />
                {repeatMode === 2 && (
                  <span className="absolute text-[10px] font-bold">1</span>
                )}
              </button>
            </div>

            {/* Progress Bar */}
            <div className="flex items-center gap-2">
              <span className="text-xs text-purple-300/70 w-10 text-right">
                {formatTime(currentTime)}
              </span>
              <div
                ref={progressRef}
                onClick={handleProgressClick}
                className="flex-1 h-1.5 bg-purple-900/50 rounded-full cursor-pointer group"
              >
                <div
                  className="h-full bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 rounded-full relative group-hover:shadow-lg group-hover:shadow-purple-400/50 transition-all duration-300"
                  style={{ width: `${(currentTime / currentSong.duration) * 100}%` }}
                >
                  <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 bg-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity shadow-lg shadow-purple-400/50"></div>
                </div>
              </div>
              <span className="text-xs text-purple-300/70 w-10">
                {formatTime(currentSong.duration)}
              </span>
            </div>
          </div>

          {/* Volume Control */}
          <div className="flex items-center gap-3 w-80 justify-end">
            <button onClick={toggleMute} className="text-purple-300/70 hover:text-white transition-colors duration-300">
              {isMuted || volume === 0 ? (
                <VolumeX className="w-5 h-5" />
              ) : (
                <Volume2 className="w-5 h-5" />
              )}
            </button>
            <input
              type="range"
              min="0"
              max="100"
              value={isMuted ? 0 : volume}
              onChange={handleVolumeChange}
              className="w-24 h-1.5 bg-purple-900/50 rounded-full appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-3 [&::-webkit-slider-thumb]:h-3 [&::-webkit-slider-thumb]:bg-gradient-to-r [&::-webkit-slider-thumb]:from-purple-400 [&::-webkit-slider-thumb]:to-pink-400 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:cursor-pointer hover:[&::-webkit-slider-thumb]:scale-110 [&::-webkit-slider-thumb]:shadow-lg [&::-webkit-slider-thumb]:shadow-purple-400/50"
            />
          </div>
        </div>
      </div>
    </div>
  )
}
