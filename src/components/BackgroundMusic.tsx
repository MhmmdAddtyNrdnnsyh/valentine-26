"use client";

import { useEffect, useRef, useState } from "react";

const songs = [
  "/songs/bergema sampai selamanya.mp3",
  "/songs/everything u are.mp3",
];

export default function BackgroundMusic() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);

  // Attempt autoplay on mount + listen for first user interaction
  useEffect(() => {
    const tryPlay = () => {
      if (audioRef.current) {
        audioRef.current
          .play()
          .then(() => {
            setIsPlaying(true);
            setHasInteracted(true);
          })
          .catch(() => {
            // Autoplay blocked — will start on first interaction
          });
      }
    };

    tryPlay();

    const handleInteraction = () => {
      if (!hasInteracted && audioRef.current) {
        audioRef.current
          .play()
          .then(() => {
            setIsPlaying(true);
            setHasInteracted(true);
          })
          .catch(() => {});
      }
    };

    window.addEventListener("click", handleInteraction, { once: true });
    window.addEventListener("touchstart", handleInteraction, { once: true });
    window.addEventListener("keydown", handleInteraction, { once: true });

    return () => {
      window.removeEventListener("click", handleInteraction);
      window.removeEventListener("touchstart", handleInteraction);
      window.removeEventListener("keydown", handleInteraction);
    };
  }, [hasInteracted]);

  // When a song ends, go to the next one (loop back to 0 at the end)
  const handleEnded = () => {
    const nextIndex = (currentIndex + 1) % songs.length;
    setCurrentIndex(nextIndex);
  };

  // When currentIndex changes, play the new song
  useEffect(() => {
    if (audioRef.current && hasInteracted) {
      audioRef.current.load();
      audioRef.current
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => {});
    }
  }, [currentIndex, hasInteracted]);

  const togglePlay = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current
        .play()
        .then(() => {
          setIsPlaying(true);
          setHasInteracted(true);
        })
        .catch(() => {});
    }
  };

  return (
    <>
      <audio ref={audioRef} preload="auto" onEnded={handleEnded}>
        <source src={songs[currentIndex]} type="audio/mpeg" />
      </audio>

      {/* Floating music toggle button */}
      <button
        onClick={togglePlay}
        aria-label={isPlaying ? "Pause music" : "Play music"}
        className="fixed bottom-6 right-6 z-50 flex h-12 w-12 items-center justify-center rounded-full bg-valentine-deep/80 text-white shadow-lg backdrop-blur-sm transition-all duration-300 hover:scale-110 hover:bg-valentine-deep"
      >
        {isPlaying ? (
          /* Music playing icon — animated bars */
          <div className="flex items-end gap-[3px] h-5">
            <span className="w-[3px] bg-white rounded-full animate-music-bar1" />
            <span className="w-[3px] bg-white rounded-full animate-music-bar2" />
            <span className="w-[3px] bg-white rounded-full animate-music-bar3" />
            <span className="w-[3px] bg-white rounded-full animate-music-bar4" />
          </div>
        ) : (
          /* Paused icon */
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="currentColor"
            className="h-6 w-6"
          >
            <path d="M9 6.882V17.12a.75.75 0 0 0 1.128.648l8.572-5.118a.75.75 0 0 0 0-1.3L10.128 6.234A.75.75 0 0 0 9 6.882Z" />
          </svg>
        )}
      </button>
    </>
  );
}
