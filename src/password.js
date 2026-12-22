export const SETS = {
  lower: "abcdefghijklmnopqrstuvwxyz",
  upper: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
  digits: "0123456789",
  symbols: "!@#$%^&*()-_=+[]{};:,.<>?",
};

const AMBIGUOUS = new Set("Il1O0|`'\"".split(""));

export function buildPool(options = {}) {
  const { lower = true, upper = true, digits = true, symbols = false, excludeAmbiguous = false } = options;
  let pool = "";
  if (lower) pool += SETS.lower;
  if (upper) pool += SETS.upper;
  if (digits) pool += SETS.digits;
  if (symbols) pool += SETS.symbols;
  if (excludeAmbiguous) pool = [...pool].filter((ch) => !AMBIGUOUS.has(ch)).join("");
  return pool;
}

function randomIndex(max, cryptoObject) {
  if (cryptoObject?.getRandomValues) {
    const limit = Math.floor(0xffffffff / max) * max;
    const buffer = new Uint32Array(1);
    let value;
    do {
      cryptoObject.getRandomValues(buffer);
      value = buffer[0];
    } while (value >= limit);
    return value % max;
  }
  return Math.floor(Math.random() * max);
}

export function generatePassword(options = {}, cryptoObject = globalThis.crypto) {
  const length = Math.min(128, Math.max(4, Math.floor(Number(options.length) || 16)));
  const enabled = ["lower", "upper", "digits", "symbols"].filter((key) =>
    key === "symbols" ? options.symbols : options[key] !== false,
  );
  if (!enabled.length) throw new Error("Select at least one character type.");
  const pool = buildPool(options);
  if (!pool) throw new Error("Character pool is empty.");

  // Guarantee one character from each selected set, then fill and shuffle.
  const chars = enabled.map((key) => {
    let set = SETS[key];
    if (options.excludeAmbiguous) set = [...set].filter((ch) => !AMBIGUOUS.has(ch)).join("");
    return set[randomIndex(set.length, cryptoObject)];
  });
  while (chars.length < length) chars.push(pool[randomIndex(pool.length, cryptoObject)]);
  for (let i = chars.length - 1; i > 0; i -= 1) {
    const j = randomIndex(i + 1, cryptoObject);
    [chars[i], chars[j]] = [chars[j], chars[i]];
  }
  return chars.slice(0, length).join("");
}

export function entropyBits(password, poolSize) {
  if (!password || !poolSize || poolSize < 2) return 0;
  return Math.round(password.length * Math.log2(poolSize));
}

export function strengthLabel(bits) {
  if (bits < 40) return "Weak";
  if (bits < 70) return "Fair";
  if (bits < 100) return "Strong";
  return "Excellent";
}
