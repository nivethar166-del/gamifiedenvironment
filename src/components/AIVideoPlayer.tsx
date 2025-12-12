import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Play, Pause, Volume2, VolumeX, Maximize, SkipForward } from 'lucide-react';

interface AIVideoPlayerProps {
  title: string;
  duration: string;
  topic: string;
  onComplete: () => void;
}

export function AIVideoPlayer({ title, duration, topic, onComplete }: AIVideoPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);

  // Convert duration string to seconds
  const getDurationInSeconds = (duration: string) => {
    const [minutes, seconds] = duration.split(':').map(Number);
    return minutes * 60 + seconds;
  };

  const totalSeconds = getDurationInSeconds(duration);

  useEffect(() => {
    let interval: any;
    if (isPlaying && currentTime < totalSeconds) {
      interval = setInterval(() => {
        setCurrentTime(prev => {
          if (prev >= totalSeconds) {
            setIsPlaying(false);
            setIsCompleted(true);
            return totalSeconds;
          }
          return prev + 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isPlaying, currentTime, totalSeconds]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const progress = (currentTime / totalSeconds) * 100;

  const getTopicVisuals = () => {
    switch (topic) {
      case 'climate':
        return {
          bg: 'from-blue-900 via-cyan-900 to-teal-900',
          icon: '🌍',
          scenes: ['Earth from space', 'Melting ice caps', 'Rising temperatures', 'Weather patterns']
        };
      case 'water':
        return {
          bg: 'from-blue-800 via-cyan-800 to-blue-900',
          icon: '💧',
          scenes: ['Water cycle animation', 'Conservation tips', 'Clean water sources', 'Daily usage']
        };
      case 'energy':
        return {
          bg: 'from-yellow-800 via-orange-800 to-red-900',
          icon: '⚡',
          scenes: ['Solar panels', 'Wind turbines', 'Hydroelectric dams', 'Green technology']
        };
      case 'plastic':
        return {
          bg: 'from-green-900 via-emerald-900 to-teal-900',
          icon: '♻️',
          scenes: ['Ocean pollution', 'Plastic breakdown', 'Recycling process', 'Eco alternatives']
        };
      case 'biodiversity':
        return {
          bg: 'from-purple-900 via-pink-900 to-rose-900',
          icon: '🦋',
          scenes: ['Tropical rainforests', 'Coral reefs', 'Wildlife habitats', 'Species diversity']
        };
      default:
        return {
          bg: 'from-gray-800 to-gray-900',
          icon: '🎬',
          scenes: ['Loading...']
        };
    }
  };

  const visuals = getTopicVisuals();
  const currentSceneIndex = Math.floor((currentTime / totalSeconds) * visuals.scenes.length);
  const currentScene = visuals.scenes[Math.min(currentSceneIndex, visuals.scenes.length - 1)];

  return (
    <div className="bg-green-950/95 backdrop-blur-sm rounded-2xl overflow-hidden shadow-xl border-4 border-lime-500">
      {/* Video Display Area */}
      <div className={`aspect-video bg-gradient-to-br ${visuals.bg} relative overflow-hidden`}>
        {/* AI-Generated Content Simulation */}
        <div className="absolute inset-0 flex items-center justify-center">
          {!isPlaying && currentTime === 0 ? (
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="text-center"
            >
              <div className="text-8xl mb-4 animate-pulse">{visuals.icon}</div>
              <h3 className="text-2xl text-white mb-2">{title}</h3>
              <p className="text-gray-400 mb-6">AI-Generated Educational Video</p>
              <button
                onClick={() => setIsPlaying(true)}
                className="bg-lime-500 hover:bg-lime-400 text-gray-900 px-8 py-4 rounded-full transition-all flex items-center gap-3 mx-auto shadow-lg border-2 border-lime-300"
              >
                <Play className="w-6 h-6 fill-current" />
                <span className="text-lg">Play Video</span>
              </button>
            </motion.div>
          ) : (
            <motion.div
              key={currentSceneIndex}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center w-full h-full flex flex-col items-center justify-center p-8"
            >
              <div className="text-9xl mb-6 animate-float">{visuals.icon}</div>
              <h4 className="text-3xl text-white mb-4">{currentScene}</h4>
              <div className="bg-black/30 backdrop-blur-sm rounded-xl px-6 py-3 border-2 border-white/30">
                <p className="text-lime-300">AI narration explaining concepts...</p>
              </div>
              {isCompleted && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute inset-0 bg-black/70 flex items-center justify-center"
                >
                  <div className="text-center">
                    <div className="text-6xl mb-4">✅</div>
                    <h3 className="text-2xl text-white mb-6">Video Complete!</h3>
                    <button
                      onClick={onComplete}
                      className="bg-lime-500 hover:bg-lime-400 text-gray-900 px-8 py-4 rounded-xl transition-all"
                    >
                      Continue to Content
                    </button>
                  </div>
                </motion.div>
              )}
            </motion.div>
          )}
        </div>

        {/* Video Overlay Controls */}
        {(isPlaying || currentTime > 0) && !isCompleted && (
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6">
            {/* Progress Bar */}
            <div className="mb-4">
              <div className="w-full h-2 bg-white/20 rounded-full overflow-hidden cursor-pointer">
                <div
                  className="h-full bg-lime-500 rounded-full transition-all"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <div className="flex items-center justify-between mt-2 text-sm text-white">
                <span>{formatTime(currentTime)}</span>
                <span>{duration}</span>
              </div>
            </div>

            {/* Controls */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <button
                  onClick={() => setIsPlaying(!isPlaying)}
                  className="w-12 h-12 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center transition-all"
                >
                  {isPlaying ? (
                    <Pause className="w-6 h-6 text-white fill-current" />
                  ) : (
                    <Play className="w-6 h-6 text-white fill-current ml-1" />
                  )}
                </button>
                <button
                  onClick={() => setIsMuted(!isMuted)}
                  className="w-10 h-10 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center transition-all"
                >
                  {isMuted ? (
                    <VolumeX className="w-5 h-5 text-white" />
                  ) : (
                    <Volume2 className="w-5 h-5 text-white" />
                  )}
                </button>
                <button
                  onClick={() => setCurrentTime(Math.min(currentTime + 10, totalSeconds))}
                  className="w-10 h-10 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center transition-all"
                  title="Skip 10s"
                >
                  <SkipForward className="w-5 h-5 text-white" />
                </button>
              </div>
              <button className="w-10 h-10 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center transition-all">
                <Maximize className="w-5 h-5 text-white" />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Video Info */}
      <div className="bg-green-900/50 p-4 border-t-2 border-lime-500">
        <h4 className="text-lime-300 mb-1">{title}</h4>
        <p className="text-sm text-gray-400">AI-generated educational content • {duration}</p>
      </div>

      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(5deg); }
        }
        .animate-float {
          animation: float 4s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}
