/** Languages written without spaces between words. */
const UNSPACED = new Set(["ja", "zh"]);

export type WordSplit = {
  words: string[];
  /** What goes between words when rendering: " " normally, "" for ja/zh. */
  joiner: string;
  /** Character offset of each word in the original text. */
  offsets: number[];
};

/**
 * Splits copy into animatable words. Spaced scripts split on spaces (as before);
 * ja/zh use Intl.Segmenter, with punctuation glued to the previous word so a
 * line never starts with "。" or "，".
 */
export function splitWords(text: string, locale: string): WordSplit {
  if (!UNSPACED.has(locale) || typeof Intl === "undefined" || !("Segmenter" in Intl)) {
    const words = text.split(" ");
    const offsets: number[] = [];
    let pos = 0;
    for (const w of words) {
      offsets.push(pos);
      pos += w.length + 1;
    }
    return { words, joiner: " ", offsets };
  }
  const words: string[] = [];
  const offsets: number[] = [];
  for (const s of new Intl.Segmenter(locale, { granularity: "word" }).segment(text)) {
    if (!s.isWordLike && words.length) words[words.length - 1] += s.segment;
    else {
      words.push(s.segment);
      offsets.push(s.index);
    }
  }
  return { words, joiner: "", offsets };
}

/**
 * Which words to highlight. `accent` is the space-separated "accentWords"
 * message. Spaced scripts: exact token match. ja/zh: each entry is a phrase,
 * and every word inside an occurrence of it is highlighted.
 */
export function accentMask(split: WordSplit, text: string, accent: string): boolean[] {
  const list = accent.split(" ").filter((a) => a && a !== "-");
  if (split.joiner === " ") {
    const set = new Set(list);
    return split.words.map((w) => set.has(w));
  }
  const ranges: [number, number][] = [];
  for (const phrase of list) {
    let i = text.indexOf(phrase);
    while (i !== -1) {
      ranges.push([i, i + phrase.length]);
      i = text.indexOf(phrase, i + phrase.length);
    }
  }
  return split.words.map((w, k) => {
    const a = split.offsets[k];
    const b = a + w.length;
    return ranges.some(([s, e]) => a < e && b > s && a >= s - 1);
  });
}
