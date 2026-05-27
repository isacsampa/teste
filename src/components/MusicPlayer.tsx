// @ts-nocheck
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from "react";
import { Play, Pause, Volume2, VolumeX, Music, Heart, Disc } from "lucide-react";

interface MusicPlayerProps {
  songTitle: string;
  songArtist: string;
  songUrl: string;
}

export default function MusicPlayer({ songTitle, songArtist, songUrl }: MusicPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [volume, setVolume] = useState(0.8);
  const [isMuted, setIsMuted] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Restart audio load when songUrl changes
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.load();
      if (isPlaying) {
        audioRef.current.play().catch(() => setIsPlaying(false));
      }
    }
  }, [songUrl]);

  // Handle Play/Pause change
  const togglePlay = () => {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play()
        .then(() => setIsPlaying(true))
        .catch((error: unknown) => {
          console.warn("Audio play blocked by browser autoplay policy. User interaction required.", error);
          // Try to toggle state back
          setIsPlaying(false);
        });
    }
  };

  // Monitor playback updates
  const handleTimeUpdate = () => {
    if (!audioRef.current) return;
    setCurrentTime(audioRef.current.currentTime);
  };

  const handleLoadedMetadata = () => {
    if (!audioRef.current) return;
    setDuration(audioRef.current.duration || 0);
  };

  const handleAudioEnded = () => {
    setIsPlaying(false);
    setCurrentTime(0);
  };

  // Skip progress bar
  const handleSeekChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!audioRef.current) return;
    const time = parseFloat(e.target.value);
    audioRef.current.currentTime = time;
    setCurrentTime(time);
  };

  // Handle volume change
  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const vol = parseFloat(e.target.value);
    setVolume(vol);
    if (audioRef.current) {
      audioRef.current.volume = vol;
    }
    setIsMuted(vol === 0);
  };

  // Toggle mute
  const toggleMute = () => {
    if (!audioRef.current) return;
    if (isMuted) {
      audioRef.current.volume = volume;
      setIsMuted(false);
    } else {
      audioRef.current.volume = 0;
      setIsMuted(true);
    }
  };

  // Formatting helpers
  const formatTime = (time: number) => {
    if (isNaN(time)) return "00:00";
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
  };

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 w-[92%] sm:w-[420px] bg-white/90 backdrop-blur-md rounded-2xl tinted-shadow-lg border border-rose-blush/60 p-4 z-999 flex flex-col gap-3 transition-all duration-300 hover:shadow-xl hover:-translate-y-0.5">
      
      {/* Hidden Native Audio Node */}
      <audio 
        ref={audioRef}
        src={songUrl}
        onTimeUpdate={handleTimeUpdate}
        onLoadedMetadata={handleLoadedMetadata}
        onEnded={handleAudioEnded}
        preload="metadata"
      />

      {/* Main Bar Controls */}
      <div className="flex items-center gap-3">
        {/* Animated Rotating Disc */}
        <div className="relative flex-shrink-0 w-12 h-12 rounded-full overflow-hidden bg-burgundy flex items-center justify-center tinted-shadow-sm group cursor-pointer" onClick={togglePlay}>
          {isPlaying ? (
            <div className="animate-spin" style={{ animationDuration: "6s" }}>
              <Disc className="w-7 h-7 text-cream stroke-[1.5]" />
            </div>
          ) : (
            <Music className="w-5 h-5 text-rose-blush" />
          )}
          <Heart className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2.5 h-2.5 text-cream fill-cream animate-pulse-slow pointer-events-none" />
        </div>

        {/* Text Metadata */}
        <div className="flex-grow min-w-0 pr-2">
          <p className="text-xs font-semibold text-rose-gold tracking-widest uppercase truncate">Nossa Canção</p>
          <p className="font-serif font-bold text-sm text-burgundy truncate">{songTitle}</p>
          <p className="text-xs text-gray-500 truncate">{songArtist}</p>
        </div>

        {/* Play Button */}
        <button 
          onClick={togglePlay}
          className="flex-shrink-0 w-10 h-10 rounded-full bg-burgundy hover:bg-burgundy-light text-cream flex items-center justify-center transition-all duration-300 hover:scale-105 active:scale-95 shadow-md shadow-burgundy/10"
          aria-label={isPlaying ? "Pause Music" : "Play Music"}
        >
          {isPlaying ? <Pause className="w-4 h-4 fill-cream" /> : <Play className="w-4 h-4 fill-cream translate-x-0.5" />}
        </button>
      </div>

      {/* Progress Slider Bar */}
      <div className="flex flex-col gap-1 w-full mt-1">
        <div className="flex items-center justify-between text-[10px] text-gray-400 font-semibold tracking-wide">
          <span>{formatTime(currentTime)}</span>
          <span>{formatTime(duration)}</span>
        </div>
        
        <input 
          type="range"
          min="0"
          max={duration || 100}
          value={currentTime}
          onChange={handleSeekChange}
          className="w-full h-1 bg-rose-blush/60 rounded-lg appearance-none cursor-pointer accent-burgundy"
          style={{
            background: `linear-gradient(to right, #570013 0%, #570013 ${(currentTime / (duration || 1)) * 100}%, rgba(250, 225, 221, 0.6) ${(currentTime / (duration || 1)) * 100}%, rgba(250, 225, 221, 0.6) 100%)`
          }}
        />
      </div>

      {/* Volume Bar & Extra settings */}
      <div className="flex items-center justify-between border-t border-rose-blush/20 pt-2 mt-0.5">
        <div className="flex items-center gap-2 text-gray-500">
          <button 
            onClick={toggleMute} 
            className="text-gray-400 hover:text-burgundy transition-colors"
            aria-label="Toggle Mute"
          >
            {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          </button>
          
          <input 
            type="range"
            min="0"
            max="1"
            step="0.05"
            value={isMuted ? 0 : volume}
            onChange={handleVolumeChange}
            className="w-16 h-1 bg-rose-blush/60 rounded-lg appearance-none cursor-pointer accent-burgundy"
            style={{
              background: `linear-gradient(to right, #570013 0%, #570013 ${(isMuted ? 0 : volume) * 100}%, rgba(250, 225, 221, 0.6) ${(isMuted ? 0 : volume) * 100}%, rgba(250, 225, 221, 0.6) 100%)`
            }}
          />
        </div>
        
        <div className="flex items-center gap-1.5 text-[10px] text-gray-400 font-semibold uppercase tracking-widest select-none">
          {isPlaying && (
            <span className="flex gap-0.5 h-3 items-end">
              <span className="w-0.5 bg-burgundy rounded-full animate-pulse" style={{ height: "40%", animationDuration: "0.5s" }}></span>
              <span className="w-0.5 bg-burgundy rounded-full animate-pulse" style={{ height: "100%", animationDuration: "0.7s" }}></span>
              <span className="w-0.5 bg-burgundy rounded-full animate-pulse" style={{ height: "60%", animationDuration: "0.4s" }}></span>
            </span>
          )}
          <span>TOCANDO JUNTOS</span>
        </div>
      </div>
      
      {/* Scope style block for styling standard range input nicely */}
      <style>{`
        input[type="range"]::-webkit-slider-thumb {
          -webkit-appearance: none;
          appearance: none;
          width: 10px;
          height: 10px;
          border-radius: 50%;
          background: #570013;
          cursor: pointer;
          transition: transform 0.1s ease;
        }
        input[type="range"]::-webkit-slider-thumb:hover {
          transform: scale(1.3);
        }
      `}</style>
    </div>
  );
}
