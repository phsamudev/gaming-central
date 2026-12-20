// Shared Pokémon type data, reusable by any Pokémon game guide.

export const types = [
  "Normal", "Fire", "Water", "Electric", "Grass", "Ice", "Fighting", "Poison", "Ground",
  "Flying", "Psychic", "Bug", "Rock", "Ghost", "Dragon", "Dark", "Steel", "Fairy",
] as const;

export type PokemonType = (typeof types)[number];

// Each attacking type lists what it hits super effectively, what resists it, and what is immune.
const chart: Record<PokemonType, [string, string, string]> = {
  Normal:   ["", "Rock Steel", "Ghost"],
  Fire:     ["Grass Ice Bug Steel", "Fire Water Rock Dragon", ""],
  Water:    ["Fire Ground Rock", "Water Grass Dragon", ""],
  Electric: ["Water Flying", "Electric Grass Dragon", "Ground"],
  Grass:    ["Water Ground Rock", "Fire Grass Poison Flying Bug Dragon Steel", ""],
  Ice:      ["Grass Ground Flying Dragon", "Fire Water Ice Steel", ""],
  Fighting: ["Normal Ice Rock Dark Steel", "Poison Flying Psychic Bug Fairy", "Ghost"],
  Poison:   ["Grass Fairy", "Poison Ground Rock Ghost", "Steel"],
  Ground:   ["Fire Electric Poison Rock Steel", "Grass Bug", "Flying"],
  Flying:   ["Grass Fighting Bug", "Electric Rock Steel", ""],
  Psychic:  ["Fighting Poison", "Psychic Steel", "Dark"],
  Bug:      ["Grass Psychic Dark", "Fire Fighting Poison Flying Ghost Steel Fairy", ""],
  Rock:     ["Fire Ice Flying Bug", "Fighting Ground Steel", ""],
  Ghost:    ["Psychic Ghost", "Dark", "Normal"],
  Dragon:   ["Dragon", "Steel", "Fairy"],
  Dark:     ["Psychic Ghost", "Fighting Dark Fairy", ""],
  Steel:    ["Ice Rock Fairy", "Fire Water Electric Steel", ""],
  Fairy:    ["Fighting Dragon Dark", "Fire Poison Steel", ""],
};

/** Damage multiplier of one attacking type against one defending type. Inverse battles flip the chart.
 *  gen4: the Generation 2–5 chart, where Steel also resists Ghost and Dark (and there is no Fairy type). */
function single(attack: PokemonType, defense: PokemonType, inverse: boolean, gen4 = false): number {
  if (gen4 && defense === "Steel" && (attack === "Ghost" || attack === "Dark")) return inverse ? 2 : 0.5;
  const [weak, resist, immune] = chart[attack].map((list) => list.split(" "));
  if (immune.includes(defense)) return inverse ? 2 : 0;
  if (weak.includes(defense)) return inverse ? 0.5 : 2;
  if (resist.includes(defense)) return inverse ? 2 : 0.5;
  return 1;
}

export function effectiveness(attack: PokemonType, defense: readonly PokemonType[], inverse = false, gen4 = false): number {
  return defense.reduce((total, type) => total * single(attack, type, inverse, gen4), 1);
}

/** Types that exist in Generations 2–5 (no Fairy). */
export const gen4Types = types.filter((t) => t !== "Fairy");

export function formatMultiplier(value: number): string {
  if (value === 0.25) return "¼×";
  if (value === 0.5) return "½×";
  return `${value}×`;
}
