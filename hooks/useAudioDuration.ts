"use client";

import { useState, useEffect } from "react";

export default function useAudioDuration(audioLink: string) {
  const [duration, setDuration] = useState("—");

  useEffect(() => {
    setDuration("—");

    if (!audioLink) return;

    const audio = new Audio();
    audio.preload = "metadata";

    function handleLoadedMetadata() {
      if (!Number.isFinite(audio.duration)) return;

      const minutes = Math.floor(audio.duration / 60);
      const seconds = Math.floor(audio.duration % 60);

      setDuration(
        `${minutes.toString().padStart(2, "0")}:${seconds
          .toString()
          .padStart(2, "0")}`,
      );
    }

    audio.addEventListener("loadedmetadata", handleLoadedMetadata);

    audio.src = audioLink;

    return () => {
      audio.removeEventListener("loadedmetadata", handleLoadedMetadata);

      audio.removeAttribute("src");
      audio.load();
    };
  }, [audioLink]);

  return duration;
}
