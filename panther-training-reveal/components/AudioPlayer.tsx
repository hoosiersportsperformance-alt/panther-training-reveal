import React, { useEffect, useRef, useState } from 'react';
import { BACKGROUND_MUSIC_URL } from '../constants';

const AudioPlayer: React.FC = () => {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isMuted, setIsMuted] = useState(true);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    // Attempt to autoplay muted on mount
    const playPromise = audio.play();
    
    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          setIsPlaying(true);
        })
        .catch((error) => {
          console.log("Autoplay prevented:", error);
          setIsPlaying(false);
        });
    }

    // Handle Print Events
    const handleBeforePrint = () => {
      if (!audio.paused) {
        audio.pause();
      }
    };

    const handleAfterPrint = () => {
      // Only resume if it was playing and the user hasn't manually paused it (logic simplified to resume if intended state is playing)
      // However, usually we want to resume only if we were playing before. 
      // For simplicity in this context, we resume if the user had it active.
      if (isPlaying && !hasInteracted) {
         audio.play().catch(e => console.error(e));
      } else if (isPlaying) {
         audio.play().catch(e => console.error(e));
      }
    };

    window.addEventListener('beforeprint', handleBeforePrint);
    window.addEventListener('afterprint', handleAfterPrint);

    return () => {
      window.removeEventListener('beforeprint', handleBeforePrint);
      window.removeEventListener('afterprint', handleAfterPrint);
    };
  }, [hasInteracted, isPlaying]);

  const toggleMute = () => {
    if (audioRef.current) {
      audioRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
      setHasInteracted(true);
      
      // If we unmute and it wasn't playing (due to autoplay block), try playing
      if (isMuted && !isPlaying) {
        audioRef.current.play().then(() => setIsPlaying(true)).catch(console.error);
      }
    }
  };

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
      setHasInteracted(true);
    }
  };

  return (
    <div className="fixed bottom-6 left-6 z-50 flex items-center gap-2 print:hidden animate-fade-in">
      <audio 
        ref={audioRef}
        src={BACKGROUND_MUSIC_URL}
        loop
        muted={isMuted}
        preload="auto"
      />

      <div className="bg-zinc-900/80 backdrop-blur-md border border-zinc-700 rounded-full p-1 pl-3 pr-1 shadow-2xl flex items-center gap-2">
        <span className="text-[10px] font-display uppercase tracking-widest text-gray-400 font-bold select-none hidden md:block mr-1">
          Audio
        </span>
        
        {/* Play/Pause Button */}
        <button
          onClick={togglePlay}
          className="w-8 h-8 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
          title={isPlaying ? "Pause Music" : "Play Music"}
        >
          {isPlaying ? (
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M6 4h4v16H6V4zm8 0h4v16h-4V4z" />
            </svg>
          ) : (
            <svg className="w-4 h-4 ml-0.5" fill="currentColor" viewBox="0 0 24 24">
               <path d="M8 5v14l11-7z" />
            </svg>
          )}
        </button>

        {/* Mute Toggle Button */}
        <button
          onClick={toggleMute}
          className={`w-8 h-8 flex items-center justify-center rounded-full transition-colors ${isMuted ? 'bg-panther-red text-white' : 'bg-white/10 hover:bg-white/20 text-white'}`}
          title={isMuted ? "Unmute" : "Mute"}
        >
          {isMuted ? (
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73 4.27 3zM12 4L9.91 6.09 12 8.18V4z" />
            </svg>
          ) : (
             <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z" />
            </svg>
          )}
        </button>
      </div>
    </div>
  );
};

export default AudioPlayer;