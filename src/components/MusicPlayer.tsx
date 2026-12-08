interface MusicPlayerProps {
  isPlaying: boolean;
  currentTime: number;
  duration: number;
  onToggle: () => void;
  onSeek: (time: number) => void;
}

function formatTime(time: number) {
  if (!Number.isFinite(time)) return "0:00";

  const minutes = Math.floor(time / 60);
  const seconds = Math.floor(time % 60);

  return `${minutes}:${seconds.toString().padStart(2, "0")}`;
}

function MusicPlayer({
  isPlaying,
  currentTime,
  duration,
  onToggle,
  onSeek,
}: MusicPlayerProps) {
  const progress = duration
    ? (currentTime / duration) * 100
    : 0;

  return (
    <div className="music-player">
      <div className="song-info">
        {/* <div className="album-art">
          ♪
        </div> */}

        <div className="song-details">
          <h3></h3>
          {/* <p>Prince</p> */}
        </div>
      </div>

      <input
        type="range"
        min="0"
        max={duration || 0}
        value={currentTime}
        onChange={(event) => onSeek(Number(event.target.value))}
        className="progress-bar"
        style={{
          "--progress": `${progress}%`,
        } as React.CSSProperties}
      />

      <div className="time-labels">
        <span>{formatTime(currentTime)}</span>
        <span>{formatTime(duration)}</span>
      </div>

      <div className="player-controls">
        <button
          className="play-button"
          onClick={onToggle}
          aria-label={isPlaying ? "Pause music" : "Play music"}
        >
          {isPlaying ? "Ⅱ" : "▶"}
        </button>
      </div>
    </div>
  );
}

export default MusicPlayer;