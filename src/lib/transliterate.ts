// Mechanical Devanagari -> IAST transliteration.
// Standard character-by-character algorithm (the same approach used by tools like
// Sanscript.js): a consonant carries an inherent "a" unless followed by a vowel
// sign (matra) or a virama. Verified against known verses before use site-wide.

const vowels: Record<string, string> = {
  अ: "a",
  आ: "ā",
  इ: "i",
  ई: "ī",
  उ: "u",
  ऊ: "ū",
  ऋ: "ṛ",
  ॠ: "ṝ",
  ऌ: "ḷ",
  ॡ: "ḹ",
  ए: "e",
  ऐ: "ai",
  ओ: "o",
  औ: "au",
};

const matras: Record<string, string> = {
  "ा": "ā",
  "ि": "i",
  "ी": "ī",
  "ु": "u",
  "ू": "ū",
  "ृ": "ṛ",
  "ॄ": "ṝ",
  "ॢ": "ḷ",
  "ॣ": "ḹ",
  "े": "e",
  "ै": "ai",
  "ो": "o",
  "ौ": "au",
};

const consonants: Record<string, string> = {
  क: "k",
  ख: "kh",
  ग: "g",
  घ: "gh",
  ङ: "ṅ",
  च: "c",
  छ: "ch",
  ज: "j",
  झ: "jh",
  ञ: "ñ",
  ट: "ṭ",
  ठ: "ṭh",
  ड: "ḍ",
  ढ: "ḍh",
  ण: "ṇ",
  त: "t",
  थ: "th",
  द: "d",
  ध: "dh",
  न: "n",
  प: "p",
  फ: "ph",
  ब: "b",
  भ: "bh",
  म: "m",
  य: "y",
  र: "r",
  ल: "l",
  व: "v",
  श: "ś",
  ष: "ṣ",
  स: "s",
  ह: "h",
  ळ: "ḷ",
};

const marks: Record<string, string> = {
  "ं": "ṃ",
  "ः": "ḥ",
  "ँ": "m̐",
  ऽ: "'",
  ꣳ: "ṃ",
  ॐ: "oṃ",
};

const digits: Record<string, string> = {
  "०": "0",
  "१": "1",
  "२": "2",
  "३": "3",
  "४": "4",
  "५": "5",
  "६": "6",
  "७": "7",
  "८": "8",
  "९": "9",
};

const VIRAMA = "्";

export function devanagariToIAST(text: string): string {
  const chars = Array.from(text);
  let out = "";
  let i = 0;
  while (i < chars.length) {
    const c = chars[i];
    if (consonants[c] !== undefined) {
      const next = chars[i + 1];
      if (next === VIRAMA) {
        out += consonants[c];
        i += 2;
      } else if (next && matras[next] !== undefined) {
        out += consonants[c] + matras[next];
        i += 2;
      } else {
        out += consonants[c] + "a";
        i += 1;
      }
      continue;
    }
    if (vowels[c] !== undefined) {
      out += vowels[c];
      i += 1;
      continue;
    }
    if (marks[c] !== undefined) {
      out += marks[c];
      i += 1;
      continue;
    }
    if (digits[c] !== undefined) {
      out += digits[c];
      i += 1;
      continue;
    }
    if (c === "।") {
      out += ",";
      i += 1;
      continue;
    }
    if (c === "॥") {
      out += ".";
      i += 1;
      continue;
    }
    out += c;
    i += 1;
  }
  return out
    .replace(/\s+/g, " ")
    .replace(/\s+([,.])/g, "$1")
    .trim();
}
