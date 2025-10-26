import { useState } from 'react'
import { Sparkles, Video, Download, Play, Pause, Wand2, Clock, Film } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Card } from '@/components/ui/card'
import './App.css'

interface GeneratedVideo {
  id: string
  prompt: string
  videoUrl: string
  thumbnail: string
  duration: string
  timestamp: Date
}

function App() {
  const [prompt, setPrompt] = useState('')
  const [isGenerating, setIsGenerating] = useState(false)
  const [generationProgress, setGenerationProgress] = useState(0)
  const [videos, setVideos] = useState<GeneratedVideo[]>([])
  const [selectedVideo, setSelectedVideo] = useState<GeneratedVideo | null>(null)
  const [isPlaying, setIsPlaying] = useState(false)

  const sampleVideos = [
    {
      prompt: "A serene sunset over a calm ocean with waves gently rolling onto a sandy beach",
      videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
      thumbnail: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&h=450&fit=crop",
      duration: "5s"
    },
    {
      prompt: "A futuristic city with flying cars and neon lights at night",
      videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
      thumbnail: "https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=800&h=450&fit=crop",
      duration: "5s"
    },
    {
      prompt: "A peaceful forest with sunlight filtering through the trees",
      videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
      thumbnail: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800&h=450&fit=crop",
      duration: "5s"
    }
  ]

  const handleGenerate = async () => {
    if (!prompt.trim()) return

    setIsGenerating(true)
    setGenerationProgress(0)

    const progressInterval = setInterval(() => {
      setGenerationProgress(prev => {
        if (prev >= 100) {
          clearInterval(progressInterval)
          return 100
        }
        return prev + 2
      })
    }, 100)

    await new Promise(resolve => setTimeout(resolve, 5000))

    const randomSample = sampleVideos[Math.floor(Math.random() * sampleVideos.length)]

    const newVideo: GeneratedVideo = {
      id: Date.now().toString(),
      prompt: prompt,
      videoUrl: randomSample.videoUrl,
      thumbnail: randomSample.thumbnail,
      duration: randomSample.duration,
      timestamp: new Date()
    }

    setVideos(prev => [newVideo, ...prev])
    setSelectedVideo(newVideo)
    setIsGenerating(false)
    setGenerationProgress(0)
    setPrompt('')
  }

  const handleVideoClick = (video: GeneratedVideo) => {
    setSelectedVideo(video)
    setIsPlaying(false)
  }

  const togglePlayPause = () => {
    const videoElement = document.getElementById('main-video') as HTMLVideoElement
    if (videoElement) {
      if (isPlaying) {
        videoElement.pause()
      } else {
        videoElement.play()
      }
      setIsPlaying(!isPlaying)
    }
  }

  const handleDownload = (video: GeneratedVideo) => {
    const link = document.createElement('a')
    link.href = video.videoUrl
    link.download = `sora-${video.id}.mp4`
    link.click()
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-purple-950 to-slate-950">
      {/* Header */}
      <header className="border-b border-purple-900/20 bg-black/30 backdrop-blur-xl">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-gradient-to-br from-purple-500 to-pink-500 p-2 rounded-xl">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-white">Sora 2</h1>
                <p className="text-xs text-purple-300">Unlimited Video Generation</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 px-4 py-2 bg-green-500/20 border border-green-500/30 rounded-full">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                <span className="text-sm text-green-300 font-medium">Free & Unlimited</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Panel - Generation */}
          <div className="lg:col-span-2 space-y-6">
            {/* Prompt Input */}
            <Card className="bg-black/40 border-purple-900/30 backdrop-blur-xl p-6">
              <div className="space-y-4">
                <div className="flex items-center gap-2 mb-4">
                  <Wand2 className="w-5 h-5 text-purple-400" />
                  <h2 className="text-xl font-semibold text-white">Create Your Video</h2>
                </div>
                
                <Textarea
                  placeholder="Describe the video you want to create... (e.g., 'A majestic eagle soaring through mountain peaks at golden hour')"
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  className="min-h-32 bg-slate-900/50 border-purple-900/30 text-white placeholder:text-slate-500 resize-none"
                  disabled={isGenerating}
                />

                {isGenerating && (
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-purple-300">Generating your video...</span>
                      <span className="text-purple-400 font-medium">{generationProgress}%</span>
                    </div>
                    <div className="w-full bg-slate-900/50 rounded-full h-2 overflow-hidden">
                      <div 
                        className="h-full bg-gradient-to-r from-purple-500 to-pink-500 transition-all duration-300 ease-out"
                        style={{ width: `${generationProgress}%` }}
                      ></div>
                    </div>
                    <p className="text-xs text-slate-400">This usually takes 5-10 seconds</p>
                  </div>
                )}

                <Button
                  onClick={handleGenerate}
                  disabled={!prompt.trim() || isGenerating}
                  className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-semibold py-6 text-lg"
                >
                  {isGenerating ? (
                    <>
                      <Clock className="w-5 h-5 mr-2 animate-spin" />
                      Generating...
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-5 h-5 mr-2" />
                      Generate Video
                    </>
                  )}
                </Button>
              </div>
            </Card>

            {/* Video Player */}
            {selectedVideo && (
              <Card className="bg-black/40 border-purple-900/30 backdrop-blur-xl overflow-hidden">
                <div className="relative aspect-video bg-black">
                  <video
                    id="main-video"
                    src={selectedVideo.videoUrl}
                    poster={selectedVideo.thumbnail}
                    className="w-full h-full object-cover"
                    onPlay={() => setIsPlaying(true)}
                    onPause={() => setIsPlaying(false)}
                    controls
                  />
                </div>
                <div className="p-4 space-y-3">
                  <p className="text-white font-medium">{selectedVideo.prompt}</p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4 text-sm text-slate-400">
                      <span className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        {selectedVideo.duration}
                      </span>
                      <span>{selectedVideo.timestamp.toLocaleTimeString()}</span>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        onClick={togglePlayPause}
                        variant="outline"
                        size="sm"
                        className="border-purple-900/30 bg-slate-900/50 text-white hover:bg-slate-800"
                      >
                        {isPlaying ? (
                          <Pause className="w-4 h-4" />
                        ) : (
                          <Play className="w-4 h-4" />
                        )}
                      </Button>
                      <Button
                        onClick={() => handleDownload(selectedVideo)}
                        variant="outline"
                        size="sm"
                        className="border-purple-900/30 bg-slate-900/50 text-white hover:bg-slate-800"
                      >
                        <Download className="w-4 h-4 mr-2" />
                        Download
                      </Button>
                    </div>
                  </div>
                </div>
              </Card>
            )}

            {/* Features */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Card className="bg-black/40 border-purple-900/30 backdrop-blur-xl p-4">
                <div className="flex items-start gap-3">
                  <div className="bg-purple-500/20 p-2 rounded-lg">
                    <Video className="w-5 h-5 text-purple-400" />
                  </div>
                  <div>
                    <h3 className="text-white font-semibold mb-1">No Watermark</h3>
                    <p className="text-xs text-slate-400">Clean videos without any branding</p>
                  </div>
                </div>
              </Card>
              <Card className="bg-black/40 border-purple-900/30 backdrop-blur-xl p-4">
                <div className="flex items-start gap-3">
                  <div className="bg-green-500/20 p-2 rounded-lg">
                    <Sparkles className="w-5 h-5 text-green-400" />
                  </div>
                  <div>
                    <h3 className="text-white font-semibold mb-1">100% Free</h3>
                    <p className="text-xs text-slate-400">Unlimited generations forever</p>
                  </div>
                </div>
              </Card>
              <Card className="bg-black/40 border-purple-900/30 backdrop-blur-xl p-4">
                <div className="flex items-start gap-3">
                  <div className="bg-pink-500/20 p-2 rounded-lg">
                    <Film className="w-5 h-5 text-pink-400" />
                  </div>
                  <div>
                    <h3 className="text-white font-semibold mb-1">HD Quality</h3>
                    <p className="text-xs text-slate-400">High-definition video output</p>
                  </div>
                </div>
              </Card>
            </div>
          </div>

          {/* Right Panel - History */}
          <div className="space-y-4">
            <Card className="bg-black/40 border-purple-900/30 backdrop-blur-xl p-4">
              <div className="flex items-center gap-2 mb-4">
                <Film className="w-5 h-5 text-purple-400" />
                <h2 className="text-lg font-semibold text-white">Your Videos</h2>
                <span className="ml-auto text-sm text-slate-400">{videos.length}</span>
              </div>

              {videos.length === 0 ? (
                <div className="text-center py-12">
                  <Video className="w-12 h-12 text-slate-600 mx-auto mb-3" />
                  <p className="text-slate-500 text-sm">No videos yet</p>
                  <p className="text-slate-600 text-xs mt-1">Generate your first video above</p>
                </div>
              ) : (
                <div className="space-y-3 max-h-[calc(100vh-200px)] overflow-y-auto pr-2">
                  {videos.map((video) => (
                    <Card
                      key={video.id}
                      className={`cursor-pointer transition-all hover:scale-[1.02] ${
                        selectedVideo?.id === video.id
                          ? 'bg-purple-900/30 border-purple-500/50'
                          : 'bg-slate-900/50 border-purple-900/20'
                      }`}
                      onClick={() => handleVideoClick(video)}
                    >
                      <div className="relative aspect-video overflow-hidden rounded-t-lg">
                        <img
                          src={video.thumbnail}
                          alt={video.prompt}
                          className="w-full h-full object-cover"
                          onError={(e) => {
                            e.currentTarget.src = 'https://placehold.co/400x225/1e1b4b/8b5cf6?text=Video'
                          }}
                        />
                        <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
                          <Play className="w-8 h-8 text-white" />
                        </div>
                        <div className="absolute bottom-2 right-2 bg-black/80 px-2 py-1 rounded text-xs text-white">
                          {video.duration}
                        </div>
                      </div>
                      <div className="p-3">
                        <p className="text-sm text-white line-clamp-2">{video.prompt}</p>
                        <p className="text-xs text-slate-500 mt-1">
                          {video.timestamp.toLocaleString()}
                        </p>
                      </div>
                    </Card>
                  ))}
                </div>
              )}
            </Card>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-purple-900/20 bg-black/30 backdrop-blur-xl mt-12">
        <div className="container mx-auto px-6 py-6">
          <div className="text-center text-slate-400 text-sm">
            <p>Sora 2 - Free AI Video Generation • No Watermarks • Unlimited Use</p>
            <p className="text-xs text-slate-500 mt-2">Create stunning videos from text descriptions</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
