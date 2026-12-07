// Pokémon Unbound (Difficult) — the chosen story team.
// Used by the Overview, Team & movesets, and Type matchups pages.
import type { PokemonType } from "./pokemon-types";

const progression = "/pokemon-unbound/progression/";

export interface Move {
  name: string;
  type: PokemonType;
  category: "Physical" | "Special" | "Status";
  why: string;
  /** How to get the move. */
  how: string;
  /** Earlier move to use until this one is available. */
  meanwhile?: string;
  /** The progression section where the move becomes available. */
  unlock?: { label: string; href: string };
}

export interface Member {
  id: string;
  name: string;
  types: [PokemonType, PokemonType];
  role: string;
  obtain: string;
  earlyMoves: string;
  moves: Move[];
  alternative?: string;
}

export const team: Member[] = [
  {
    id: "garchomp",
    name: "Garchomp",
    types: ["Dragon", "Ground"],
    role: "Physical Ground and Dragon attacker, and the lead of the offense. Switch out of Ice attacks, which hit it for 4×.",
    obtain: "Choose Gible as your starter. Evolves into Gabite at Lv. 24 and Garchomp at Lv. 48.",
    earlyMoves: "Use Bulldoze and Dual Chop as Gabite while the stronger Ground and Dragon moves come online.",
    moves: [
      { name: "Earthquake", type: "Ground", category: "Physical", why: "Strong spread damage. Pair with Gyarados in doubles.", how: "TM026: Great Desert, above the Tomb of Borrius. Needs Rock Smash and Rock Climb. Or learn it naturally at Lv. 63.", meanwhile: "Bulldoze", unlock: { label: "Rock Climb · Gym 6", href: `${progression}#gym-6-big-mo` } },
      { name: "Dragon Claw", type: "Dragon", category: "Physical", why: "Accurate Dragon damage.", how: "Gabite learns it at Lv. 44.", meanwhile: "Dual Chop" },
      { name: "Crunch", type: "Dark", category: "Physical", why: "Coverage against Ghost and Psychic types.", how: "Learned on evolving into Garchomp." },
      { name: "Swords Dance", type: "Normal", category: "Status", why: "Boosts Attack when a matchup gives you a free turn.", how: "TM075: Dehara Game Corner, 4,000 Coins.", unlock: { label: "Dehara City", href: `${progression}#gym-5-galavan` } },
    ],
    alternative: "For Steel coverage, swap Crunch for Iron Head: the Steel Gem tutor in the Dehara branch of KBT Expressway teaches it for 3 Steel Gems on Tue, Thu, Sat and Sun.",
  },
  {
    id: "gyarados",
    name: "Gyarados",
    types: ["Water", "Flying"],
    role: "Switches into Ground attacks aimed at Magnezone or Houndoom. Intimidate softens physical attackers, especially in doubles, and it can stay in beside Garchomp's Earthquake.",
    obtain: "Get the Old Rod from the fisherman in the Route 7 house near Frost Mountain. Fish Magikarp on Route 7 and raise it to Lv. 20.",
    earlyMoves: "Starts with Bite. Use Brine until Waterfall.",
    moves: [
      { name: "Waterfall", type: "Water", category: "Physical", why: "Physical Water damage with a chance to flinch.", how: "Learns it at Lv. 40. HM07 (field use) comes from beating Tessy.", meanwhile: "Brine" },
      { name: "Ice Fang", type: "Ice", category: "Physical", why: "Hits Gliscor, Flygon and other Ice-weak foes.", how: "Crater Town Move Relearner (house southeast of the Pokémon Center), 1 Heart Scale, after Magikarp evolves.", unlock: { label: "Crater Town", href: `${progression}#gym-3-alice` } },
      { name: "Dragon Dance", type: "Dragon", category: "Status", why: "Boosts Attack and Speed together.", how: "Learns it at Lv. 43." },
      { name: "Protect", type: "Normal", category: "Status", why: "Buys a turn for your partner in doubles.", how: "TM017: Fallshore TM merchant, ₽10,000.", unlock: { label: "Fallshore City", href: `${progression}#gym-4-mel` } },
    ],
  },
  {
    id: "mega-gardevoir",
    name: "Mega Gardevoir",
    types: ["Psychic", "Fairy"],
    role: "Special attacker. Switches into a predicted Dragon move for free, then threatens the attacker with Fairy damage.",
    obtain: "Catch Ralts in Route 4 grass. Kirlia at Lv. 20, Gardevoir at Lv. 30. Gardevoirite is in Vivill Warehouse B2F hidden storage.",
    earlyMoves: "Use Draining Kiss and Psybeam before Moonblast and Psychic. Keep Gardevoirite equipped once you have it.",
    moves: [
      { name: "Moonblast", type: "Fairy", category: "Special", why: "Strong single-target Fairy attack.", how: "Learns it at Lv. 56. For a spread Fairy move, recover Dazzling Gleam at the Move Relearner after evolving.", meanwhile: "Draining Kiss" },
      { name: "Psychic", type: "Psychic", category: "Special", why: "Hits Poison and Fighting types.", how: "Learns it at Lv. 48.", meanwhile: "Psybeam" },
      { name: "Shadow Ball", type: "Ghost", category: "Special", why: "Hits opposing Psychic and Ghost types.", how: "TM030: Surf to the island in the Route 9 lake.", unlock: { label: "Surf · Gym 5", href: `${progression}#gym-5-galavan` } },
      { name: "Calm Mind", type: "Psychic", category: "Status", why: "Boosts Special Attack and Special Defense.", how: "Learns it at Lv. 35." },
    ],
  },
  {
    id: "magnezone",
    name: "Magnezone",
    types: ["Electric", "Steel"],
    role: "Resists Ice, Fairy and Dragon attacks aimed at Garchomp. Electric moves threaten Water and Flying types. Ground moves hit it for 4×.",
    obtain: "Catch Magnemite on Thundercap Mountain 1F. Magneton at Lv. 30. Level Magneton up once on the mountain to get Magnezone.",
    earlyMoves: "Use Spark and Mirror Shot at first. Discharge (Lv. 39) is an upgrade in singles, but in doubles it also hits your ally, so pair it with Garchomp or wait for Thunderbolt.",
    moves: [
      { name: "Thunderbolt", type: "Electric", category: "Special", why: "Strong single-target Electric damage.", how: "TM024: Thundercap Mountain 1F (enter from Epidimy Town), Surf across the pond near the entrance.", meanwhile: "Spark", unlock: { label: "Surf · Gym 5", href: `${progression}#gym-5-galavan` } },
      { name: "Flash Cannon", type: "Steel", category: "Special", why: "Steel damage for Fairy, Ice and Rock types.", how: "Learns it at Lv. 48.", meanwhile: "Mirror Shot" },
      { name: "Volt Switch", type: "Electric", category: "Special", why: "Deals damage and brings in a teammate. A Ground-type target blocks the switch.", how: "TM092: reward for beating Galavan.", unlock: { label: "Gym 5 reward", href: `${progression}#gym-5-galavan` } },
      { name: "Protect", type: "Normal", category: "Status", why: "Lets an ally act while Magnezone shields itself.", how: "TM017: Fallshore TM merchant, ₽10,000.", unlock: { label: "Fallshore City", href: `${progression}#gym-4-mel` } },
    ],
  },
  {
    id: "houndoom",
    name: "Houndoom",
    types: ["Dark", "Fire"],
    role: "Resists Ghost attacks aimed at Gardevoir and threatens Ghosts with Dark moves. Fire coverage handles Steel types.",
    obtain: "Catch Houndour in Route 5 grass at night. Evolves at Lv. 24.",
    earlyMoves: "Use Fire Fang and Bite early. Incinerate (Lv. 30) and Crunch (Lv. 35) bridge the gap to the target set.",
    moves: [
      { name: "Flamethrower", type: "Fire", category: "Special", why: "Reliable special Fire damage.", how: "Learns it at Lv. 44.", meanwhile: "Incinerate" },
      { name: "Fiery Wrath", type: "Dark", category: "Special", why: "Special Dark damage that hits both opponents in doubles.", how: "Learns it at Lv. 58.", meanwhile: "Crunch" },
      { name: "Sludge Bomb", type: "Poison", category: "Special", why: "Poison coverage against Fairy types.", how: "TM036: flooded part of Antisis Sewers. Needs Surf and Waterfall.", unlock: { label: "Waterfall · Gym 7", href: `${progression}#gym-7-tessy` } },
      { name: "Nasty Plot", type: "Dark", category: "Status", why: "Boosts Special Attack when you have a safe opening.", how: "Learns it at Lv. 54." },
    ],
  },
  {
    id: "breloom",
    name: "Breloom",
    types: ["Grass", "Fighting"],
    role: "Physical Grass and Fighting attacker. Grass moves punish Water/Ground opponents, and Spore gives reliable sleep.",
    obtain: "Catch Shroomish in Route 9 grass. Wild ones are already past Lv. 23 and evolve on their next level-up.",
    earlyMoves: "On joining, use Mach Punch and Force Palm. Bullet Seed at Lv. 33 gives Grass damage. Keep a filler slot until Spore.",
    moves: [
      { name: "Seed Bomb", type: "Grass", category: "Physical", why: "Consistent physical Grass damage regardless of ability.", how: "Learns it at Lv. 44.", meanwhile: "Bullet Seed" },
      { name: "Mach Punch", type: "Fighting", category: "Physical", why: "Priority to finish weakened foes.", how: "Learned on evolving from Shroomish." },
      { name: "Brick Break", type: "Fighting", category: "Physical", why: "Stronger Fighting hit that can clear opposing screens.", how: "TM031: Ruins of Void, behind rocks. Needs Rock Smash.", meanwhile: "Force Palm", unlock: { label: "Rock Smash · Gym 3", href: `${progression}#gym-3-alice` } },
      { name: "Spore", type: "Grass", category: "Status", why: "Sleep support. Grass types, and grounded targets in Misty Terrain, are immune.", how: "Learns it at Lv. 50." },
    ],
  },
];
