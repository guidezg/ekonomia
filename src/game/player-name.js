export const NAME_MIN = 3;
export const NAME_MAX = 20;

/** Returns the name without surplus spaces, or null if it cannot be used. */
export function cleanName(input) {
  if (typeof input !== "string") return null;
  const name = input.normalize("NFC").replace(/\s+/g, " ").trim();
  // Rejects control characters and invisible ones that could disguise or garble a name.
  if (/[\p{Cc}\p{Cf}\p{Co}\p{Cn}\p{Cs}]/u.test(name)) return null;
  const length = [...name].length;
  return length >= NAME_MIN && length <= NAME_MAX ? name : null;
}
