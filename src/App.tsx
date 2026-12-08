import { useRef, useState } from "react";
import "./App.css";

import Lyrics from "./components/Lyrics";
import MusicPlayer from "./components/MusicPlayer";
import { lyrics } from "./data/lyrics";

function App() {
  const audioRef = useRef<HTMLAudioElement>(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  const toggleMusic = async () => {
    const audio = audioRef.current;

    if (!audio) return;

    if (audio.paused) {
      try {
        await audio.play();
        setIsPlaying(true);
      } catch (error) {
        console.error("Unable to play audio:", error);
      }
    } else {
      audio.pause();
      setIsPlaying(false);
    }
  };

  const handleSeek = (time: number) => {
    if (audioRef.current) {
      audioRef.current.currentTime = time;
      setCurrentTime(time);
    }
  };

  return (
    <main className="app">
      <video
        className="background-video"
        src="/video/background.mp4"
        autoPlay
        loop
        muted
        playsInline
      />

      <div className="video-overlay" />

      <section className="content">
        <header className="top-header">
          <span className="brand">MY GUARDIAN ANGEL</span>
          <span className="subtitle">
            A little something for you
          </span>
        </header>

        <Lyrics
          lyrics={lyrics}
          currentTime={currentTime}
        />

        <MusicPlayer
          isPlaying={isPlaying}
          currentTime={currentTime}
          duration={duration}
          onToggle={toggleMusic}
          onSeek={handleSeek}
        />

        <audio
          ref={audioRef}
          src="/music/song.mp3"
          onTimeUpdate={(event) =>
            setCurrentTime(event.currentTarget.currentTime)
          }
          onLoadedMetadata={(event) =>
            setDuration(event.currentTarget.duration)
          }
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
          onEnded={() => setIsPlaying(false)}
        />
      </section>
    </main>
  );
}

export default App;