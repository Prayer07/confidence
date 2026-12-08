import { useEffect, useRef } from "react";
import type { LyricLine } from "../data/lyrics";

interface LyricsProps {
  lyrics: LyricLine[];
  currentTime: number;
}

function Lyrics({ lyrics, currentTime }: LyricsProps) {
  const activeWordRef = useRef<HTMLSpanElement>(null);

  const allWords = lyrics.flatMap((line, lineIndex) =>
    line.words.map((word, wordIndex) => ({
      ...word,
      lineIndex,
      wordIndex,
    }))
  );

  const activeWord = allWords.find(
    (word) =>
      currentTime >= word.startTime &&
      currentTime < word.endTime
  );

  useEffect(() => {
    activeWordRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });
  }, [activeWord?.startTime]);

  return (
    <div className="lyrics-container">
      {lyrics.map((line, lineIndex) => (
        <p className="lyric-line" key={lineIndex}>
          {line.words.map((word, wordIndex) => {
            const isActive =
              activeWord?.lineIndex === lineIndex &&
              activeWord?.wordIndex === wordIndex;

            const isPast = currentTime >= word.endTime;

            return (
              <span
                key={wordIndex}
                ref={isActive ? activeWordRef : null}
                className={`lyric-word ${
                  isActive ? "active" : ""
                } ${isPast ? "past" : ""}`}
              >
                {word.text}{" "}
              </span>
            );
          })}
        </p>
      ))}
    </div>
  );
}

export default Lyrics;