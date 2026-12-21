"use client";

import { AiOutlineClockCircle } from "react-icons/ai";
import useAudioDuration from "@/hooks/useAudioDuration";

interface AudioDurationProps {
  audioLink: string;
}

export default function AudioDuration({ audioLink }: AudioDurationProps) {
  const duration = useAudioDuration(audioLink);

  return (
    <div className="audio__duration">
      <AiOutlineClockCircle />
      <span>{duration}</span>
    </div>
  );
}
