"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import type { Song } from "@/data/content";
import {
  CloseIcon,
  MusicIcon,
  MuteIcon,
  NextTrackIcon,
  PauseIcon,
  PlayIcon,
  PrevTrackIcon,
  VolumeIcon,
} from "./icons";

type MusicPlayerProps = {
  songs: Song[];
  /** Set true right when the gift opens, to show a brief hint over the speaker button. */
  showHint?: boolean;
};

function formatTime(seconds: number) {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${String(secs).padStart(2, "0")}`;
}

export default function MusicPlayer({ songs, showHint = false }: MusicPlayerProps) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const hintRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  const [isOpen, setIsOpen] = useState(false);
  const [trackIndex, setTrackIndex] = useState(0);
  const [ready, setReady] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [loadError, setLoadError] = useState(false);
  const [hintVisible, setHintVisible] = useState(false);
  const autoStartedRef = useRef(false);

  const hasSongs = songs.length > 0;
  const currentSong = songs[trackIndex];

  // Pick a random starting song whenever the site opens (client-only to stay SSR-safe)
  useEffect(() => {
    if (!hasSongs) return;
    setTrackIndex(Math.floor(Math.random() * songs.length));
    setReady(true);
  }, [hasSongs, songs.length]);

  const attemptPlay = useCallback(() => {
    const audio = audioRef.current;
    if (!audio || !hasSongs) return;
    setLoadError(false);
    const playPromise = audio.play();
    if (playPromise) {
      playPromise
        .then(() => {
          autoStartedRef.current = true;
          setIsPlaying(true);
        })
        .catch(() => {
          // Browser blocked autoplay before user interaction; first tap/key will start it.
          setIsPlaying(false);
        });
    } else {
      autoStartedRef.current = true;
      setIsPlaying(true);
    }
  }, [hasSongs]);

  // Listen for synchronous user-gesture start signal (fired when the correct PIN is
  // entered on the lock screen, or when opening the gift) and desktop shortcut toggle ("vibe")
  useEffect(() => {
    const onStartMusic = () => {
      if (!autoStartedRef.current) {
        attemptPlay();
      }
    };
    const onTogglePlayer = () => {
      setHintVisible(false);
      setIsOpen((prev) => {
        const next = !prev;
        if (next && !isPlaying) {
          attemptPlay();
        }
        return next;
      });
    };
    window.addEventListener("tia-start-music", onStartMusic);
    window.addEventListener("tia-toggle-music-player", onTogglePlayer);
    return () => {
      window.removeEventListener("tia-start-music", onStartMusic);
      window.removeEventListener("tia-toggle-music-player", onTogglePlayer);
    };
  }, [attemptPlay, isPlaying]);

  // Keep audio element play/pause & src changes in sync
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !ready || !currentSong) return;
    setLoadError(false);
    setCurrentTime(0);
    setDuration(0);
    if (isPlaying) {
      audio.play().catch(() => {
        setIsPlaying(false);
      });
    } else {
      audio.pause();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready, trackIndex, currentSong?.url]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !ready) return;
    if (isPlaying) {
      audio.play().catch(() => {
        setIsPlaying(false);
      });
    } else {
      audio.pause();
    }
  }, [ready, isPlaying]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.muted = isMuted;
    }
  }, [isMuted]);

  // Show a brief hint over the speaker button once the gift opens
  useEffect(() => {
    if (!showHint || !hasSongs) return;
    setHintVisible(true);
    const timer = window.setTimeout(() => setHintVisible(false), 5500);
    return () => window.clearTimeout(timer);
  }, [showHint, hasSongs]);

  useEffect(() => {
    if (!hintVisible || !hintRef.current) return;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;
    gsap.fromTo(
      hintRef.current,
      { opacity: 0, y: 8, scale: 0.92 },
      { opacity: 1, y: 0, scale: 1, duration: 0.45, ease: "power3.out" }
    );
  }, [hintVisible]);

  useEffect(() => {
    if (!isOpen || !panelRef.current) return;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;
    gsap.fromTo(
      panelRef.current,
      { opacity: 0, y: 12, scale: 0.95 },
      { opacity: 1, y: 0, scale: 1, duration: 0.3, ease: "power3.out" }
    );
  }, [isOpen]);

  const handlePrev = () => {
    if (!hasSongs) return;
    setTrackIndex((prev) => (prev - 1 + songs.length) % songs.length);
    setIsPlaying(true);
  };

  const handleNext = () => {
    if (!hasSongs) return;
    setTrackIndex((prev) => (prev + 1) % songs.length);
    setIsPlaying(true);
  };

  const handleSelectTrack = (index: number) => {
    setTrackIndex(index);
    setIsPlaying(true);
  };

  const handleSeek = (event: React.ChangeEvent<HTMLInputElement>) => {
    const audio = audioRef.current;
    if (!audio) return;
    const nextTime = Number(event.target.value);
    audio.currentTime = nextTime;
    setCurrentTime(nextTime);
  };

  if (!hasSongs) {
    return (
      <div className="music-dock" aria-label="Music player">
        <span className="btn btn--icon music-speaker" aria-hidden="true">
          <MusicIcon size={18} />
        </span>
      </div>
    );
  }

  const progressPct = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;

  return (
    <div className="music-dock" aria-label="Background music player">
      <audio
        ref={audioRef}
        src={ready ? currentSong.url : undefined}
        preload="metadata"
        onTimeUpdate={() => {
          if (audioRef.current) setCurrentTime(audioRef.current.currentTime);
        }}
        onLoadedMetadata={() => {
          if (audioRef.current) setDuration(audioRef.current.duration);
        }}
        onEnded={() => {
          setTrackIndex((prev) => (prev + 1) % songs.length);
          setIsPlaying(true);
        }}
        onError={() => {
          setIsPlaying(false);
          setLoadError(true);
        }}
      />

      {isOpen ? (
        <div
          ref={panelRef}
          className="mini-player"
          role="dialog"
          aria-label="Mini music player"
        >
          <div className="mini-player__bar">
            <span className="mini-player__bar-title">
              ♪ mini_player.mp3 ({trackIndex + 1}/{songs.length})
            </span>
            <button
              type="button"
              className="mini-player__close"
              onClick={() => setIsOpen(false)}
              aria-label="Minimize music player"
              title="Minimize"
            >
              <CloseIcon size={12} />
            </button>
          </div>

          <div className="mini-player__screen">
            <div className="mini-player__meta">
              <span className="mini-player__song">{currentSong.title}</span>
              <span className="mini-player__artist">{currentSong.artist}</span>
            </div>

            <div className="mini-player__scrubber">
              <div className="mini-player__track">
                <div className="mini-player__fill" style={{ width: `${progressPct}%` }} />
                <input
                  type="range"
                  min={0}
                  max={duration || 100}
                  step={0.5}
                  value={Math.min(currentTime, duration || 100)}
                  onChange={handleSeek}
                  aria-label="Seek song position"
                  className="mini-player__range"
                />
              </div>
              <div className="mini-player__times">
                <span>{formatTime(currentTime)}</span>
                <span>{formatTime(duration)}</span>
              </div>
            </div>
          </div>

          {loadError ? (
            <p className="mini-player__error">Couldn&apos;t load this track — try another one!</p>
          ) : null}

          <div className="mini-player__controls">
            <button
              type="button"
              className="btn btn--icon mini-player__btn"
              onClick={handlePrev}
              aria-label="Previous song"
              data-tooltip="Previous"
            >
              <PrevTrackIcon />
            </button>

            <button
              type="button"
              className="btn btn--icon mini-player__btn mini-player__btn--play"
              onClick={() => {
                autoStartedRef.current = true;
                setIsPlaying((value) => !value);
              }}
              aria-pressed={isPlaying}
              aria-label={isPlaying ? "Pause song" : "Play song"}
              data-tooltip={isPlaying ? "Pause" : "Play"}
            >
              {isPlaying ? <PauseIcon /> : <PlayIcon />}
            </button>

            <button
              type="button"
              className="btn btn--icon mini-player__btn"
              onClick={handleNext}
              aria-label="Next song"
              data-tooltip="Next"
            >
              <NextTrackIcon />
            </button>

            <button
              type="button"
              className={`btn mini-player__mute ${isMuted ? "is-muted" : ""}`}
              onClick={() => setIsMuted((value) => !value)}
              aria-pressed={isMuted}
              aria-label={isMuted ? "Unmute music" : "Mute music"}
            >
              {isMuted ? <MuteIcon size={16} /> : <VolumeIcon size={16} />}
              <span>{isMuted ? "Unmute" : "Mute"}</span>
            </button>
          </div>

          <ul className="mini-player__list" aria-label="Playlist">
            {songs.map((song, index) => {
              const active = index === trackIndex;
              return (
                <li key={song.url}>
                  <button
                    type="button"
                    className={`mini-player__track-btn ${active ? "is-active" : ""}`}
                    onClick={() => handleSelectTrack(index)}
                  >
                    <span className="mini-player__track-num">
                      {active && isPlaying ? "▶" : String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="mini-player__track-name">{song.title}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      ) : null}

      {hintVisible && !isOpen ? (
        <div className="music-player__hint" ref={hintRef} role="status">
          <span className="music-player__hint-text">
            {isPlaying ? "🎵 Playing in background — tap to open!" : "🎵 Tap speaker for songs!"}
          </span>
        </div>
      ) : null}

      <button
        type="button"
        className={`btn btn--icon music-speaker ${isPlaying && !isMuted ? "is-playing" : ""}`}
        onClick={() => {
          if (!isPlaying && !autoStartedRef.current) {
            attemptPlay();
          }
          setIsOpen((open) => !open);
          setHintVisible(false);
        }}
        aria-expanded={isOpen}
        aria-label={isOpen ? "Close mini music player" : "Open mini music player"}
        data-tooltip={isOpen ? "Hide player" : "Music player"}
      >
        {isMuted ? <MuteIcon size={20} /> : <VolumeIcon size={20} />}
        {isPlaying && !isMuted ? <span className="music-speaker__note" aria-hidden="true">♪</span> : null}
      </button>
    </div>
  );
}
