export interface LyricWord {
  text: string;
  startTime: number;
  endTime: number;
}

export interface LyricLine {
  words: LyricWord[];
}

// Word-level timings from forced alignment. Seconds from the start of the audio.
export const lyrics: LyricLine[] = [
  {
    words: [
      { text: "I", startTime: 3.08, endTime: 3.08 },
      { text: "found", startTime: 3.08, endTime: 3.52 },
      { text: "a", startTime: 3.52, endTime: 3.74 },
      { text: "love", startTime: 3.74, endTime: 4.20 },
      { text: "for", startTime: 6.14, endTime: 6.48 },
      { text: "me", startTime: 6.48, endTime: 7.56 },
    ],
  },
  {
    words: [
      { text: "Oh,", startTime: 9.06, endTime: 10.50 },
      { text: "darling,", startTime: 10.50, endTime: 11.12 },
      { text: "just", startTime: 11.12, endTime: 11.36 },
      { text: "dive", startTime: 11.36, endTime: 11.92 },
      { text: "right", startTime: 11.92, endTime: 12.38 },
      { text: "in", startTime: 12.38, endTime: 12.74 },
    ],
  },
  {
    words: [
      { text: "And", startTime: 13.78, endTime: 14.20 },
      { text: "follow", startTime: 14.26, endTime: 14.60 },
      { text: "my", startTime: 14.60, endTime: 15.10 },
      { text: "lead", startTime: 15.10, endTime: 15.88 },
    ],
  },
  {
    words: [
      { text: "Well,", startTime: 17.88, endTime: 18.10 },
      { text: "I", startTime: 18.10, endTime: 18.30 },
      { text: "found", startTime: 18.30, endTime: 18.70 },
      { text: "a", startTime: 18.70, endTime: 18.94 },
      { text: "girl", startTime: 18.94, endTime: 19.44 },
    ],
  },
  {
    words: [
      { text: "Beautiful", startTime: 21.68, endTime: 22.40 },
      { text: "and", startTime: 22.40, endTime: 23.42 },
      { text: "sweet", startTime: 23.42, endTime: 23.86 },
    ],
  },
  {
    words: [
      { text: "Oh,", startTime: 25.24, endTime: 25.58 },
      { text: "I", startTime: 25.62, endTime: 25.82 },
      { text: "never", startTime: 25.82, endTime: 26.28 },
      { text: "knew", startTime: 26.28, endTime: 26.84 },
      { text: "you", startTime: 26.84, endTime: 27.44 },
      { text: "were", startTime: 27.44, endTime: 27.96 },
      { text: "the", startTime: 27.96, endTime: 28.26 },
      { text: "someone", startTime: 28.26, endTime: 28.84 },
      { text: "waiting", startTime: 28.84, endTime: 29.78 },
      { text: "for", startTime: 29.78, endTime: 29.98 },
      { text: "me", startTime: 30.30, endTime: 31.06 },
    ],
  },
  {
    words: [
      { text: "'Cause", startTime: 32.10, endTime: 32.22 },
      { text: "we", startTime: 32.22, endTime: 32.50 },
      { text: "were", startTime: 32.50, endTime: 32.78 },
      { text: "just", startTime: 32.78, endTime: 33.12 },
      { text: "kids", startTime: 33.12, endTime: 33.48 },
      { text: "when", startTime: 33.48, endTime: 33.82 },
      { text: "we", startTime: 33.82, endTime: 34.04 },
      { text: "fell", startTime: 34.04, endTime: 34.70 },
      { text: "in", startTime: 34.70, endTime: 35.88 },
      { text: "love", startTime: 35.88, endTime: 36.36 },
    ],
  },
  {
    words: [
      { text: "Not", startTime: 36.98, endTime: 37.24 },
      { text: "knowing", startTime: 37.24, endTime: 37.74 },
      { text: "what", startTime: 37.74, endTime: 38.66 },
      { text: "it", startTime: 38.66, endTime: 39.42 },
      { text: "was", startTime: 39.42, endTime: 40.16 },
    ],
  },
  {
    words: [
      { text: "I", startTime: 40.82, endTime: 41.06 },
      { text: "will", startTime: 41.06, endTime: 41.32 },
      { text: "not", startTime: 41.32, endTime: 41.64 },
      { text: "give", startTime: 41.64, endTime: 42.20 },
      { text: "you", startTime: 42.20, endTime: 43.52 },
      { text: "up", startTime: 43.52, endTime: 44.08 },
      { text: "this", startTime: 44.08, endTime: 45.38 },
      { text: "time", startTime: 45.38, endTime: 47.36 },
    ],
  },
  {
    words: [
      { text: "Oh,", startTime: 48.24, endTime: 48.38 },
      { text: "darling,", startTime: 48.38, endTime: 49.08 },
      { text: "just", startTime: 49.08, endTime: 49.18 },
      { text: "kiss", startTime: 49.18, endTime: 49.72 },
      { text: "me", startTime: 49.72, endTime: 50.48 },
      { text: "slow", startTime: 50.48, endTime: 51.34 },
    ],
  },
  {
    words: [
      { text: "Your", startTime: 52.10, endTime: 52.32 },
      { text: "heart", startTime: 52.32, endTime: 52.86 },
      { text: "is", startTime: 52.86, endTime: 53.08 },
      { text: "all", startTime: 53.08, endTime: 53.66 },
      { text: "I", startTime: 53.66, endTime: 54.54 },
      { text: "own", startTime: 54.54, endTime: 55.24 },
    ],
  },
  {
    words: [
      { text: "And", startTime: 56.00, endTime: 56.26 },
      { text: "in", startTime: 56.26, endTime: 56.54 },
      { text: "your", startTime: 56.54, endTime: 56.88 },
      { text: "eyes,", startTime: 56.88, endTime: 57.88 },
      { text: "you're", startTime: 57.88, endTime: 58.62 },
      { text: "holding", startTime: 59.72, endTime: 59.82 },
      { text: "mine", startTime: 60.84, endTime: 60.84 },
    ],
  },
  {
    words: [
      { text: "Baby,", startTime: 61.66, endTime: 64.40 },
      { text: "I'm", startTime: 64.40, endTime: 66.06 },
      { text: "dancing", startTime: 66.34, endTime: 67.08 },
      { text: "in", startTime: 67.08, endTime: 67.88 },
      { text: "the", startTime: 67.88, endTime: 68.12 },
      { text: "dark", startTime: 68.12, endTime: 68.74 },
    ],
  },
  {
    words: [
      { text: "With", startTime: 69.86, endTime: 70.00 },
      { text: "you", startTime: 70.00, endTime: 70.50 },
      { text: "between", startTime: 70.50, endTime: 71.18 },
      { text: "my", startTime: 71.18, endTime: 72.00 },
      { text: "arms", startTime: 72.00, endTime: 72.66 },
    ],
  },
  {
    words: [
      { text: "Barefoot", startTime: 73.98, endTime: 74.82 },
      { text: "on", startTime: 74.82, endTime: 75.38 },
      { text: "the", startTime: 75.38, endTime: 75.66 },
      { text: "grass", startTime: 75.66, endTime: 76.42 },
    ],
  },
  {
    words: [
      { text: "While", startTime: 77.56, endTime: 77.68 },
      { text: "listenin'", startTime: 77.68, endTime: 78.70 },
      { text: "to", startTime: 78.70, endTime: 78.92 },
      { text: "our", startTime: 78.92, endTime: 79.44 },
      { text: "favourite", startTime: 79.44, endTime: 80.00 },
      { text: "song", startTime: 80.00, endTime: 80.48 },
    ],
  },
  {
    words: [
      { text: "When", startTime: 80.88, endTime: 81.10 },
      { text: "you", startTime: 81.10, endTime: 81.32 },
      { text: "said", startTime: 81.32, endTime: 81.84 },
      { text: "you", startTime: 81.84, endTime: 82.34 },
      { text: "looked", startTime: 82.34, endTime: 83.02 },
      { text: "a", startTime: 83.02, endTime: 83.32 },
      { text: "mess", startTime: 83.32, endTime: 83.84 },
    ],
  },
  {
    words: [
      { text: "I", startTime: 84.30, endTime: 84.58 },
      { text: "whispered", startTime: 84.58, endTime: 85.40 },
      { text: "underneath", startTime: 85.40, endTime: 86.34 },
      { text: "my", startTime: 86.34, endTime: 87.06 },
      { text: "breath", startTime: 87.06, endTime: 87.64 },
    ],
  },
  {
    words: [
      { text: "But", startTime: 88.10, endTime: 88.20 },
      { text: "you", startTime: 88.20, endTime: 88.36 },
      { text: "heard", startTime: 88.36, endTime: 89.54 },
      { text: "it", startTime: 90.04, endTime: 90.30 },
    ],
  },
  {
    words: [
      { text: "\"Darling,", startTime: 90.70, endTime: 91.18 },
      { text: "you", startTime: 91.18, endTime: 91.50 },
      { text: "look", startTime: 91.50, endTime: 92.26 },
      { text: "perfect", startTime: 92.90, endTime: 93.88 },
      { text: "tonight\"", startTime: 100.60, endTime: 101.44 },
    ],
  },
  {
    words: [
      { text: "Well,", startTime: 101.44, endTime: 101.56 },
      { text: "I", startTime: 101.56, endTime: 101.58 },
      { text: "found", startTime: 101.58, endTime: 102.02 },
      { text: "a", startTime: 102.02, endTime: 102.30 },
      { text: "woman", startTime: 102.30, endTime: 103.12 },
    ],
  },
  {
    words: [
      { text: "Stronger", startTime: 105.30, endTime: 105.90 },
      { text: "than", startTime: 105.90, endTime: 106.04 },
      { text: "anyone", startTime: 106.04, endTime: 106.84 },
      { text: "I", startTime: 106.84, endTime: 107.36 },
      { text: "know", startTime: 107.36, endTime: 107.68 },
    ],
  },
  {
    words: [
      { text: "She", startTime: 108.88, endTime: 109.10 },
      { text: "shares", startTime: 109.10, endTime: 109.52 },
      { text: "my", startTime: 109.52, endTime: 109.76 },
      { text: "dreams", startTime: 109.76, endTime: 110.38 },
    ],
  },
  {
    words: [
      { text: "I", startTime: 110.70, endTime: 110.82 },
      { text: "hope", startTime: 110.82, endTime: 111.32 },
      { text: "that", startTime: 111.56, endTime: 111.66 },
      { text: "someday,", startTime: 111.66, endTime: 111.76 },
      { text: "I'll", startTime: 112.76, endTime: 112.96 },
      { text: "share", startTime: 112.96, endTime: 113.26 },
      { text: "her", startTime: 113.26, endTime: 113.68 },
      { text: "home", startTime: 113.68, endTime: 114.62 },
    ],
  },
  {
    words: [
      { text: "I", startTime: 115.64, endTime: 116.66 },
      { text: "found", startTime: 116.66, endTime: 117.08 },
      { text: "a", startTime: 117.08, endTime: 117.36 },
      { text: "love", startTime: 117.36, endTime: 117.82 },
    ],
  },
  {
    words: [
      { text: "To", startTime: 120.82, endTime: 120.92 },
      { text: "carry", startTime: 120.92, endTime: 121.24 },
      { text: "more", startTime: 121.24, endTime: 121.80 },
      { text: "than", startTime: 121.80, endTime: 122.20 },
      { text: "just", startTime: 122.20, endTime: 122.64 },
      { text: "my", startTime: 122.64, endTime: 123.18 },
      { text: "secrets", startTime: 123.18, endTime: 123.62 },
    ],
  },
  {
    words: [
      { text: "To", startTime: 124.68, endTime: 124.78 },
      { text: "carry", startTime: 124.78, endTime: 125.06 },
      { text: "love", startTime: 125.06, endTime: 125.54 },
    ],
  },
  {
    words: [
      { text: "To", startTime: 126.14, endTime: 126.30 },
      { text: "carry", startTime: 126.32, endTime: 126.64 },
      { text: "children", startTime: 126.64, endTime: 127.48 },
      { text: "of", startTime: 127.48, endTime: 128.54 },
      { text: "our", startTime: 128.54, endTime: 128.88 },
      { text: "own", startTime: 129.88, endTime: 129.88 },
    ],
  },
  {
    words: [
      { text: "We", startTime: 130.86, endTime: 131.10 },
      { text: "are", startTime: 131.10, endTime: 131.28 },
      { text: "still", startTime: 131.28, endTime: 131.58 },
      { text: "kids,", startTime: 131.58, endTime: 132.10 },
      { text: "but", startTime: 132.10, endTime: 132.26 },
      { text: "we're", startTime: 132.26, endTime: 132.60 },
      { text: "so", startTime: 132.60, endTime: 133.06 },
      { text: "in", startTime: 133.06, endTime: 134.10 },
      { text: "love", startTime: 134.10, endTime: 134.92 },
    ],
  },
  {
    words: [
      { text: "Fightin'", startTime: 135.78, endTime: 136.44 },
      { text: "against", startTime: 136.44, endTime: 137.14 },
      { text: "all", startTime: 137.14, endTime: 137.92 },
      { text: "odds", startTime: 137.92, endTime: 138.88 },
    ],
  },
  {
    words: [
      { text: "I", startTime: 139.32, endTime: 139.56 },
      { text: "know", startTime: 139.56, endTime: 139.86 },
      { text: "we'll", startTime: 139.86, endTime: 140.14 },
      { text: "be", startTime: 140.14, endTime: 140.66 },
      { text: "alright", startTime: 140.66, endTime: 142.42 },
      { text: "this", startTime: 142.42, endTime: 143.86 },
      { text: "time", startTime: 143.86, endTime: 145.14 },
    ],
  },
  {
    words: [
      { text: "Darling,", startTime: 146.74, endTime: 147.80 },
      { text: "just", startTime: 147.80, endTime: 147.80 },
      { text: "hold", startTime: 147.80, endTime: 148.38 },
      { text: "my", startTime: 148.38, endTime: 149.16 },
      { text: "hand", startTime: 149.16, endTime: 150.06 },
    ],
  },
  {
    words: [
      { text: "Be", startTime: 150.42, endTime: 150.56 },
      { text: "my", startTime: 150.56, endTime: 150.98 },
      { text: "girl,", startTime: 150.98, endTime: 151.64 },
      { text: "I'll", startTime: 151.66, endTime: 151.66 },
      { text: "be", startTime: 151.70, endTime: 152.16 },
      { text: "your", startTime: 152.16, endTime: 153.10 },
      { text: "man", startTime: 153.10, endTime: 153.72 },
    ],
  },
  {
    words: [
      { text: "I", startTime: 154.20, endTime: 154.66 },
      { text: "see", startTime: 154.66, endTime: 154.98 },
      { text: "my", startTime: 154.98, endTime: 155.32 },
      { text: "future", startTime: 155.36, endTime: 156.24 },
      { text: "in", startTime: 156.24, endTime: 157.94 },
      { text: "your", startTime: 157.94, endTime: 158.46 },
      { text: "eyes", startTime: 158.46, endTime: 158.72 },
    ],
  },
  {
    words: [
      { text: "Oh,", startTime: 160.90, endTime: 162.06 },
      { text: "baby,", startTime: 162.06, endTime: 162.94 },
      { text: "I'm", startTime: 162.94, endTime: 163.50 },
    ],
  },
  {
    words: [
      { text: "Dancin'", startTime: 164.62, endTime: 165.86 },
      { text: "in", startTime: 165.86, endTime: 166.40 },
      { text: "the", startTime: 166.40, endTime: 166.66 },
      { text: "dark", startTime: 166.66, endTime: 167.32 },
    ],
  },
  {
    words: [
      { text: "With", startTime: 167.86, endTime: 168.72 },
      { text: "you", startTime: 168.72, endTime: 169.06 },
      { text: "between", startTime: 169.06, endTime: 169.74 },
      { text: "my", startTime: 169.74, endTime: 170.52 },
      { text: "arms", startTime: 170.52, endTime: 171.12 },
    ],
  },
  {
    words: [
      { text: "Barefoot", startTime: 172.40, endTime: 173.32 },
      { text: "on", startTime: 173.32, endTime: 173.92 },
      { text: "the", startTime: 173.92, endTime: 174.20 },
      { text: "grass", startTime: 174.20, endTime: 174.88 },
    ],
  },
  {
    words: [
      { text: "Listenin'", startTime: 176.16, endTime: 177.06 },
      { text: "to", startTime: 177.06, endTime: 177.44 },
      { text: "our", startTime: 177.44, endTime: 178.00 },
      { text: "favourite", startTime: 178.00, endTime: 178.52 },
      { text: "song", startTime: 178.52, endTime: 179.00 },
    ],
  },
  {
    words: [
      { text: "When", startTime: 179.40, endTime: 179.64 },
      { text: "I", startTime: 179.64, endTime: 179.96 },
      { text: "saw", startTime: 179.96, endTime: 180.34 },
      { text: "you", startTime: 180.34, endTime: 180.86 },
      { text: "in", startTime: 180.86, endTime: 181.56 },
      { text: "that", startTime: 181.56, endTime: 181.82 },
      { text: "dress,", startTime: 181.82, endTime: 182.60 },
      { text: "lookin'", startTime: 182.88, endTime: 183.48 },
      { text: "so", startTime: 183.48, endTime: 183.72 },
      { text: "beautiful", startTime: 183.72, endTime: 184.56 },
    ],
  },
  {
    words: [
      { text: "I", startTime: 184.56, endTime: 185.66 },
      { text: "don't", startTime: 185.66, endTime: 186.48 },
      { text: "deserve", startTime: 186.74, endTime: 187.62 },
      { text: "this", startTime: 188.40, endTime: 188.86 },
    ],
  },
  {
    words: [
      { text: "Darling,", startTime: 189.20, endTime: 190.12 },
      { text: "you", startTime: 190.12, endTime: 190.12 },
      { text: "look", startTime: 190.12, endTime: 190.78 },
      { text: "perfect", startTime: 190.78, endTime: 192.34 },
      { text: "tonight", startTime: 192.34, endTime: 193.42 },
    ],
  },
  {
    words: [
      { text: "No,", startTime: 199.64, endTime: 200.00 },
      { text: "no,", startTime: 200.00, endTime: 200.32 },
      { text: "no", startTime: 200.32, endTime: 200.82 },
    ],
  },
  {
    words: [
      { text: "Mm", startTime: 204.78, endTime: 204.78 },
    ],
  },
  {
    words: [
      { text: "Baby,", startTime: 205.72, endTime: 208.64 },
      { text: "I'm", startTime: 208.64, endTime: 209.98 },
    ],
  },
  {
    words: [
      { text: "Dancin'", startTime: 210.12, endTime: 211.38 },
      { text: "in", startTime: 211.38, endTime: 211.88 },
      { text: "the", startTime: 211.88, endTime: 212.14 },
      { text: "dark", startTime: 212.14, endTime: 212.74 },
    ],
  },
  {
    words: [
      { text: "With", startTime: 214.00, endTime: 214.16 },
      { text: "you", startTime: 214.16, endTime: 214.50 },
      { text: "between", startTime: 214.50, endTime: 215.18 },
      { text: "my", startTime: 215.18, endTime: 216.14 },
      { text: "arms", startTime: 216.14, endTime: 216.60 },
    ],
  },
  {
    words: [
      { text: "Barefoot", startTime: 217.82, endTime: 218.82 },
      { text: "on", startTime: 218.82, endTime: 219.36 },
      { text: "the", startTime: 219.36, endTime: 219.68 },
      { text: "grass", startTime: 219.68, endTime: 220.34 },
    ],
  },
  {
    words: [
      { text: "Listenin'", startTime: 221.54, endTime: 222.70 },
      { text: "to", startTime: 222.70, endTime: 222.92 },
      { text: "our", startTime: 222.92, endTime: 223.46 },
      { text: "favourite", startTime: 223.46, endTime: 224.02 },
      { text: "song", startTime: 224.02, endTime: 224.48 },
    ],
  },
  {
    words: [
      { text: "I", startTime: 224.92, endTime: 225.14 },
      { text: "have", startTime: 225.14, endTime: 225.44 },
      { text: "faith", startTime: 225.54, endTime: 225.96 },
      { text: "in", startTime: 225.96, endTime: 226.38 },
      { text: "what", startTime: 226.38, endTime: 226.74 },
      { text: "I", startTime: 226.74, endTime: 227.22 },
      { text: "see", startTime: 227.22, endTime: 227.64 },
    ],
  },
  {
    words: [
      { text: "Now", startTime: 228.38, endTime: 228.60 },
      { text: "I", startTime: 228.60, endTime: 228.90 },
      { text: "know", startTime: 228.90, endTime: 229.18 },
      { text: "I", startTime: 229.18, endTime: 229.74 },
      { text: "have", startTime: 229.74, endTime: 230.12 },
      { text: "met", startTime: 230.12, endTime: 230.68 },
      { text: "an", startTime: 230.68, endTime: 231.26 },
      { text: "angel", startTime: 231.26, endTime: 232.20 },
      { text: "in", startTime: 232.20, endTime: 233.00 },
      { text: "person", startTime: 233.00, endTime: 234.10 },
    ],
  },
  {
    words: [
      { text: "And", startTime: 234.86, endTime: 234.86 },
      { text: "she", startTime: 234.86, endTime: 235.36 },
      { text: "looks", startTime: 235.36, endTime: 236.40 },
      { text: "perfect", startTime: 236.40, endTime: 237.84 },
    ],
  },
  {
    words: [
      { text: "I", startTime: 238.28, endTime: 238.60 },
      { text: "don't", startTime: 238.60, endTime: 239.40 },
      { text: "deserve", startTime: 239.40, endTime: 240.80 },
      { text: "this", startTime: 240.80, endTime: 241.94 },
    ],
  },
  {
    words: [
      { text: "You", startTime: 242.70, endTime: 243.10 },
      { text: "look", startTime: 243.10, endTime: 243.82 },
      { text: "perfect", startTime: 243.82, endTime: 245.60 },
      { text: "tonight", startTime: 245.60, endTime: 246.44 },
    ],
  },
];