"use client";

import { useState, useRef, useEffect } from "react";
import { Play, Pause, Maximize, Minimize, Waves } from "lucide-react";
import Link from "next/link";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "FloatChat: Demo | Connect with the waves",
};

const DemoPage = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const videoContainerRef = useRef<HTMLDivElement>(null);
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const togglePlayPause = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const toggleFullscreen = () => {
    if (!videoContainerRef.current) return;

    if (!document.fullscreenElement) {
      videoContainerRef.current.requestFullscreen();
      setIsFullscreen(true);
    } else {
      document.exitFullscreen();
      setIsFullscreen(false);
    }
  };

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };

    document.addEventListener("fullscreenchange", handleFullscreenChange);

    return () => {
      document.removeEventListener("fullscreenchange", handleFullscreenChange);
    };
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const handleTimeUpdate = () => {
      setProgress((video.currentTime / video.duration) * 100);
      setCurrentTime(video.currentTime);
    };

    const handleLoadedMetadata = () => {
      setDuration(video.duration);
    };

    const handleVideoEnd = () => {
      setIsPlaying(false);
      setProgress(100);
    };

    video.addEventListener("timeupdate", handleTimeUpdate);
    video.addEventListener("loadedmetadata", handleLoadedMetadata);
    video.addEventListener("ended", handleVideoEnd);

    return () => {
      video.removeEventListener("timeupdate", handleTimeUpdate);
      video.removeEventListener("loadedmetadata", handleLoadedMetadata);
      video.removeEventListener("ended", handleVideoEnd);
    };
  }, []);

  const handleSeek = (e: React.MouseEvent<HTMLDivElement>) => {
    if (videoRef.current) {
      const seekbar = e.currentTarget;
      const rect = seekbar.getBoundingClientRect();
      const seekTime = ((e.clientX - rect.left) / rect.width) * duration;
      videoRef.current.currentTime = seekTime;
      setProgress((seekTime / duration) * 100);
    }
  };

  const formatTime = (timeInSeconds: number) => {
    const minutes = Math.floor(timeInSeconds / 60);
    const seconds = Math.floor(timeInSeconds % 60);
    return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(
      2,
      "0"
    )}`;
  };

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <header className="absolute top-0 left-0 right-0 z-30 p-8">
        <Link href="/" className="inline-flex items-center space-x-3 group">
          <div className="w-10 h-10 bg-gradient-to-br from-slate-800 to-slate-600 rounded-xl flex items-center justify-center shadow-sm transition-transform duration-300 group-hover:scale-105">
            <Waves className="w-5 h-5 text-white" strokeWidth={2} />
          </div>
          <span className="text-slate-900 font-semibold text-xl tracking-tight">FloatChat</span>
        </Link>
      </header>
      <main className="mx-auto max-w-5xl px-4 py-24 sm:py-32">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-light tracking-tighter text-slate-800 sm:text-5xl">
            FloatChat in Action
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-slate-600">
            See how our platform transforms complex data into intuitive,
            conversational&nbsp;insights.
          </p>
        </div>

        <div ref={videoContainerRef} className="relative w-full" style={{ paddingTop: "56.25%" }}>
          <video
            ref={videoRef}
            className="absolute top-0 left-0 w-full h-full rounded-xl bg-slate-900 shadow-2xl shadow-slate-900/20"
            onClick={togglePlayPause}
            src="/WhatsApp Video 2025-09-14 at 23.44.29_fa169466.mp4"
            playsInline
          />
          {!isPlaying && (
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <button
                onClick={togglePlayPause}
                className="pointer-events-auto w-20 h-20 bg-slate-900/30 backdrop-blur-md rounded-full flex items-center justify-center text-white transition-transform hover:scale-110"
                aria-label="Play video"
              >
                <Play size={40} className="ml-1" />
              </button>
            </div>
          )}
        </div>

        <div className="mt-6 flex items-center gap-4 text-slate-600">
          <button
            onClick={togglePlayPause}
            className="flex-shrink-0 w-10 h-10 flex items-center justify-center rounded-full hover:bg-slate-100"
            aria-label={isPlaying ? "Pause" : "Play"}
          >
            {isPlaying ? <Pause size={20} /> : <Play size={20} />}
          </button>
          <div
            className="relative w-full h-2 bg-slate-200 rounded-full cursor-pointer group"
            onClick={handleSeek}
          >
            <div
              className="absolute top-0 left-0 h-full bg-slate-800 rounded-full"
              style={{ width: `${progress}%` }}
            />
            <div
              className="absolute top-1/2 -translate-y-1/2 w-4 h-4 bg-slate-900 rounded-full transition-transform transform scale-0 group-hover:scale-100"
              style={{ left: `calc(${progress}% - 8px)` }}
            />
          </div>
          <div className="flex-shrink-0 font-mono text-sm">
            <span>{formatTime(currentTime)}</span> /{" "}
            <span>{formatTime(duration)}</span>
          </div>
          <button
            onClick={toggleFullscreen}
            className="flex-shrink-0 w-10 h-10 flex items-center justify-center rounded-full hover:bg-slate-100"
            aria-label={isFullscreen ? "Exit Fullscreen" : "Enter Fullscreen"}
          >
            {isFullscreen ? <Minimize size={20} /> : <Maximize size={20} />}
          </button>
        </div>
      </main>
    </div>
  );
};

export default DemoPage;
