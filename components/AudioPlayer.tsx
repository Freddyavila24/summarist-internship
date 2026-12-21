"use client";

import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { FaPlay, FaPause } from "react-icons/fa";
import { MdReplay10, MdForward10 } from "react-icons/md";

import type { Book } from "@/types/book";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { openModal } from "@/redux/slices/modalSlice";
import PlayerSkeleton from "@/components/PlayerSkeleton";
import useSubscription from "@/hooks/useSubscription";

interface AudioPlayerProps {
  id: string;
}

export default function AudioPlayer({ id }: AudioPlayerProps) {
  const [book, setBook] = useState<Book | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [audioError, setAudioError] = useState("");

  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  const audioRef = useRef<HTMLAudioElement | null>(null);

  const router = useRouter();
  const dispatch = useAppDispatch();

  const user = useAppSelector((state) => state.auth.user);
  const authLoading = useAppSelector((state) => state.auth.loading);

  // Dynamic subscription status
  const {
    isPremium,
    loading: subscriptionLoading,
    error: subscriptionError,
  } = useSubscription();

  const uid = user?.uid;

  // Fetch individual book
  useEffect(() => {
    if (authLoading || !uid) return;

    const controller = new AbortController();

    async function fetchBook() {
      setLoading(true);
      setError("");
      setBook(null);

      // Reset audio state
      setIsPlaying(false);
      setCurrentTime(0);
      setDuration(0);
      setAudioError("");

      try {
        const response = await fetch(
          `https://us-central1-summaristt.cloudfunctions.net/getBook?id=${encodeURIComponent(id)}`,
          { signal: controller.signal },
        );

        if (!response.ok) {
          throw new Error("Failed to fetch book");
        }

        const data: Book = await response.json();

        if (!data?.id) {
          throw new Error("Book not found");
        }

        if (!controller.signal.aborted) {
          setBook(data);
        }
      } catch {
        if (!controller.signal.aborted) {
          setError("Unable to load this book.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchBook();

    return () => controller.abort();
  }, [id, uid, authLoading]);

  // Authentication protection
  useEffect(() => {
    if (!authLoading && !user) {
      dispatch(openModal());
    }
  }, [user, authLoading, dispatch]);

  // Premium book protection
  useEffect(() => {
    if (authLoading || loading || !user || !book || book.id !== id) {
      return;
    }

    // Free books do not require a subscription
    if (!book.subscriptionRequired) return;

    // Wait until subscription verification is complete
    if (subscriptionLoading || subscriptionError) {
      return;
    }

    // Redirect only users without Premium access
    if (!isPremium) {
      router.replace("/choose-plan");
    }
  }, [
    book,
    id,
    user,
    authLoading,
    loading,
    subscriptionLoading,
    subscriptionError,
    isPremium,
    router,
  ]);

  // Format audio timestamps
  function formatTime(time: number) {
    if (!Number.isFinite(time)) return "00:00";

    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);

    return `${minutes.toString().padStart(2, "0")}:${seconds
      .toString()
      .padStart(2, "0")}`;
  }

  // Play and pause audio
  async function togglePlay() {
    const audio = audioRef.current;

    if (!audio) return;

    setAudioError("");

    if (audio.paused) {
      try {
        await audio.play();
      } catch {
        setAudioError("Unable to play audio.");
      }
    } else {
      audio.pause();
    }
  }

  // Rewind and forward
  function skipAudio(seconds: number) {
    const audio = audioRef.current;

    if (!audio || !Number.isFinite(audio.duration)) {
      return;
    }

    audio.currentTime = Math.max(
      0,
      Math.min(audio.currentTime + seconds, audio.duration),
    );

    setCurrentTime(audio.currentTime);
  }

  // Change audio progress
  function handleSeek(event: React.ChangeEvent<HTMLInputElement>) {
    const audio = audioRef.current;

    if (!audio) return;

    const newTime = Number(event.target.value);

    audio.currentTime = newTime;
    setCurrentTime(newTime);
  }

  // Authentication loading
  if (authLoading) {
    return <PlayerSkeleton />;
  }

  // Prevent logged-out users from accessing the player
  if (!user) {
    return (
      <main className="player__message">
        <h2>Please log in to access this book.</h2>

        <button className="btn" onClick={() => dispatch(openModal())}>
          Login
        </button>
      </main>
    );
  }

  // Book loading
  if (loading) {
    return <PlayerSkeleton />;
  }

  // Book error state
  if (error || !book) {
    return (
      <main className="player__message">
        <p role="alert">{error || "Book not found."}</p>
      </main>
    );
  }

  // Prevent displaying a previous book during navigation
  if (book.id !== id) {
    return <PlayerSkeleton />;
  }

  // Verify access to Premium books
  if (book.subscriptionRequired) {
    // Wait for subscription verification
    if (subscriptionLoading) {
      return <PlayerSkeleton />;
    }

    // Handle subscription verification errors
    if (subscriptionError) {
      return (
        <main className="player__message">
          <p role="alert">
            Unable to verify your subscription. Please refresh and try again.
          </p>
        </main>
      );
    }

    // Prevent Basic users from accessing Premium content
    if (!isPremium) {
      return (
        <main className="player__message">
          <p>A Premium subscription is required.</p>

          <button
            className="btn"
            onClick={() => router.replace("/choose-plan")}
          >
            Upgrade to Premium
          </button>
        </main>
      );
    }
  }

  return (
    <main className="player">
      {/* Book summary */}
      <div className="player__summary">
        <h1 className="player__title">{book.title}</h1>

        <div className="player__text">{book.summary}</div>
      </div>

      {/* Audio element */}
      <audio
        key={book.id}
        ref={audioRef}
        src={book.audioLink}
        preload="metadata"
        onLoadedMetadata={(event) => {
          const length = event.currentTarget.duration;

          setDuration(Number.isFinite(length) ? length : 0);
        }}
        onTimeUpdate={(event) =>
          setCurrentTime(event.currentTarget.currentTime)
        }
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onEnded={() => setIsPlaying(false)}
        onError={() => {
          setAudioError("Unable to load audio.");
          setIsPlaying(false);
        }}
      />

      {/* Audio player controls */}
      <div className="audio-player">
        {/* Book information */}
        <div className="audio-player__book">
          <figure className="audio-player__image">
            <img src={book.imageLink} alt={book.title} />
          </figure>

          <div className="audio-player__details">
            <div className="audio-player__title">{book.title}</div>

            <div className="audio-player__author">{book.author}</div>
          </div>
        </div>

        {/* Playback buttons */}
        <div className="audio-player__controls">
          <button
            className="audio-player__skip"
            onClick={() => skipAudio(-10)}
            aria-label="Rewind 10 seconds"
            disabled={!duration}
          >
            <MdReplay10 />
          </button>

          <button
            className="audio-player__play"
            onClick={togglePlay}
            aria-label={isPlaying ? "Pause" : "Play"}
          >
            {isPlaying ? <FaPause /> : <FaPlay />}
          </button>

          <button
            className="audio-player__skip"
            onClick={() => skipAudio(10)}
            aria-label="Forward 10 seconds"
            disabled={!duration}
          >
            <MdForward10 />
          </button>
        </div>

        {/* Audio progress */}
        <div className="audio-player__progress">
          <span className="audio-player__time">{formatTime(currentTime)}</span>

          <input
            type="range"
            className="audio-player__range"
            min={0}
            max={duration || 0}
            step={0.1}
            value={currentTime}
            onChange={handleSeek}
            disabled={!duration}
            aria-label="Audio playback position"
            aria-valuetext={formatTime(currentTime)}
          />

          <span className="audio-player__time">{formatTime(duration)}</span>
        </div>

        {audioError && (
          <p className="audio-player__error" role="alert">
            {audioError}
          </p>
        )}
      </div>
    </main>
  );
}
