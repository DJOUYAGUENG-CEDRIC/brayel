'use client';

import { useEffect, useRef, useState } from 'react';

const SPEEDS = [1, 1.5, 2];

function formatTime(time) {
  const seconds = Math.floor(Number.isFinite(time) ? time : 0);
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;
}

export default function AudioMessage({ src }) {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [speedIndex, setSpeedIndex] = useState(0);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (audio.readyState >= 1 && !audio.error) {
      setDuration(audio.duration);
      setReady(true);
    }
  }, []);

  const togglePlay = async () => {
    const audio = audioRef.current;
    if (!audio.paused) {
      audio.pause();
      return;
    }
    await audio.play().catch(() => setIsPlaying(false));
  };

  const cycleSpeed = () => {
    const next = (speedIndex + 1) % SPEEDS.length;
    audioRef.current.playbackRate = SPEEDS[next];
    setSpeedIndex(next);
  };

  return (
    <div className="brayel-bubble brayel-audio" hidden={!ready}>
      <audio ref={audioRef} src={src} preload="metadata"
        onLoadedMetadata={(event) => {
          setDuration(event.currentTarget.duration);
          setReady(true);
        }}
        onTimeUpdate={(event) => setCurrentTime(event.currentTarget.currentTime)}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onEnded={() => setIsPlaying(false)}
        onError={() => setReady(false)}
      />

      <div className="brayel-player" role="group" aria-label="Message vocal">
        <button type="button" className="brayel-play" onClick={togglePlay} aria-label={isPlaying ? 'Pause' : 'Lire le vocal'}>
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            {isPlaying ? <path d="M6 5h4v14H6zm8 0h4v14h-4z" /> : <path d="m8 5 11 7-11 7z" />}
          </svg>
        </button>

        <div className="brayel-progress">
          <input type="range" min={0} max={Number.isFinite(duration) ? duration : 0} step={0.1}
            value={currentTime}
            onChange={(event) => { audioRef.current.currentTime = Number(event.currentTarget.value); }}
            aria-label="Position de lecture" />
          <span>{formatTime(currentTime)} / {formatTime(duration)}</span>
        </div>

        <button type="button" className="brayel-speed" onClick={cycleSpeed} aria-label={`Vitesse de lecture ${SPEEDS[speedIndex]}×`}>
          {SPEEDS[speedIndex]}×
        </button>
      </div>
    </div>
  );
}
