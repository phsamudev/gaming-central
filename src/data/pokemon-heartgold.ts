// Pokémon HeartGold — the chosen story team, Totodile start.
// Used by the Overview and Team & movesets pages.
// Learnsets: pokemondb.net Gen 4 (HGSS) tables. TM and catch locations: Serebii and pokemondb, HGSS rows.
import type { Member } from "./pokemon-team";

const johto = "/pokemon-heartgold/walkthrough/johto/";
const kanto = "/pokemon-heartgold/walkthrough/kanto/";
const relearner = "Move Relearner in Blackthorn City (costs a Heart Scale)";

export const team: Member[] = [
  {
    id: "feraligatr",
    name: "Feraligatr",
    types: ["Water"],
    role: "Physical Water attacker for the whole run. Ice Fang covers Clair's and Lance's Dragons and Grass types.",
    obtain: "Choose Totodile from Professor Elm in New Bark Town. Croconaw at Lv. 18, Feraligatr at Lv. 30.",
    earlyMoves: "Water Gun and Bite carry the early gyms. Ice Fang arrives at Lv. 20 as Totodile or Lv. 21 as Croconaw.",
    moves: [
      { name: "Waterfall", type: "Water", category: "Physical", power: 80, why: "Main Water attack.", how: "HM07: found in the Ice Path.", meanwhile: "Water Gun", unlock: { label: "Ice Path · before Gym 8", href: `${johto}#route-44-and-the-ice-path` } },
      { name: "Ice Fang", type: "Ice", category: "Physical", power: 65, why: "Hits Dragon, Grass, Flying and Ground types.", how: "Level-up: Totodile Lv. 20, Croconaw Lv. 21." },
      { name: "Crunch", type: "Dark", category: "Physical", power: 80, why: "Hits Ghost and Psychic types: Morty, Will, Sabrina, Red's Espeon.", how: "Level-up: Croconaw Lv. 30 (if it hasn't evolved yet), Feraligatr Lv. 32.", meanwhile: "Bite" },
      { name: "Swords Dance", type: "Normal", category: "Status", why: "Doubles Attack when an opponent can't hurt it much.", how: "TM75: Goldenrod Game Corner, 4,000 Coins." },
    ],
    alternative: "Ice Punch from the Battle Frontier move tutors (paid in BP) is a stronger Ice move than Ice Fang.",
  },
  {
    id: "ampharos",
    name: "Ampharos",
    types: ["Electric"],
    role: "Special Electric attacker. Handles Water and Flying types: Falkner, Misty, Gyarados, Red's Blastoise.",
    obtain: "Catch Mareep on Route 32 (also Routes 42 and 43). Flaaffy at Lv. 15, Ampharos at Lv. 30.",
    earlyMoves: "Discharge arrives at Lv. 28 as Mareep, Lv. 31 as Flaaffy, or Lv. 34 as Ampharos. Use it until Thunderbolt.",
    moves: [
      { name: "Thunderbolt", type: "Electric", category: "Special", power: 95, why: "Main Electric attack, without Discharge's damage to allies in doubles.", how: "TM24: Goldenrod Game Corner, 10,000 Coins. Also found in Cerulean Cave 2F (Kanto).", meanwhile: "Discharge", unlock: { label: "Goldenrod City", href: `${johto}#goldenrod-city` } },
      { name: "Signal Beam", type: "Bug", category: "Special", power: 75, why: "Hits Psychic and Dark types: Will, Sabrina, Karen.", how: "Level-up: Ampharos Lv. 42." },
      { name: "Power Gem", type: "Rock", category: "Special", power: 70, why: "Hits Fire, Ice and Flying types: Pryce, Blaine, Red's Charizard.", how: "Level-up: Ampharos Lv. 59." },
    ],
    alternative: "The fourth slot is free: keep an HM or a field move there.",
  },
  {
    id: "heracross",
    name: "Heracross",
    types: ["Bug", "Fighting"],
    role: "Physical Fighting attacker. Breaks Whitney's Miltank, Pryce, Jasmine, Karen and Red's Snorlax.",
    obtain: "Headbutt trees. Azalea Town trees give Lv. 2–5; Route 45 trees give Lv. 21–30. Headbutt itself is taught free by the tutor in Ilex Forest.",
    earlyMoves: "Aerial Ace at Lv. 13 and Brick Break at Lv. 19 do the work until Close Combat.",
    moves: [
      { name: "Close Combat", type: "Fighting", category: "Physical", power: 120, why: "Strongest Fighting attack it gets.", how: "Level-up: Lv. 37.", meanwhile: "Brick Break (Lv. 19)" },
      { name: "Megahorn", type: "Bug", category: "Physical", power: 120, why: "Hits Psychic and Dark types.", how: "Level-up: Lv. 55.", meanwhile: "Aerial Ace (Lv. 13)" },
      { name: "Night Slash", type: "Dark", category: "Physical", power: 70, why: "Hits Ghost types, which are immune to Close Combat.", how: `Lv. 1 move. If yours doesn't know it, the ${relearner} can teach it.` },
      { name: "Stone Edge", type: "Rock", category: "Physical", power: 100, why: "Hits Flying, Fire and Ice types: Falkner, Blaine, Pryce, Red's Charizard.", how: "TM71: Battle Frontier, 80 BP." },
    ],
  },
  {
    id: "espeon",
    name: "Espeon",
    types: ["Psychic"],
    role: "Fast special attacker. Handles Chuck, Bruno, Koga and Janine.",
    obtain: "Gift Eevee (Lv. 5) from Bill at his house in Goldenrod City, after you bump into him in Ecruteak City. Evolves into Espeon with high friendship during the day.",
    earlyMoves: "Confusion at Lv. 15, Swift at Lv. 29, Psybeam at Lv. 36.",
    moves: [
      { name: "Psychic", type: "Psychic", category: "Special", power: 90, why: "Main Psychic attack.", how: "TM29: Saffron City (Kanto). Or level-up at Lv. 64.", meanwhile: "Psybeam", unlock: { label: "Saffron City · Kanto", href: `${kanto}#saffron-city` } },
      { name: "Shadow Ball", type: "Ghost", category: "Special", power: 80, why: "Hits Psychic and Ghost types: Will, Morty, Sabrina, Red's Espeon.", how: "TM30: reward for beating Morty.", unlock: { label: "Morty · Gym 4", href: `${johto}#ecruteak-city` } },
      { name: "Calm Mind", type: "Psychic", category: "Status", why: "Raises Special Attack and Special Defense.", how: "TM04: Battle Frontier, 48 BP." },
      { name: "Signal Beam", type: "Bug", category: "Special", power: 75, why: "Hits Dark types like Karen's, which are immune to Psychic.", how: "Battle Frontier move tutor, paid in BP." },
    ],
  },
  {
    id: "ho-oh",
    name: "Ho-Oh",
    types: ["Fire", "Flying"],
    role: "HeartGold's legendary. Fire for Jasmine, Erika and Red's Venusaur; Earthquake for Rock and Electric types.",
    obtain: "Top of the Bell Tower in Ecruteak City, Lv. 45. Needs the Rainbow Wing (Radio Tower director, after Team Rocket) and the Clear Bell (beat the five Kimono Girls).",
    earlyMoves: "At Lv. 45 it should already know Extrasensory, Sunny Day, Fire Blast and Sacred Fire (its last four level-up moves).",
    moves: [
      { name: "Sacred Fire", type: "Fire", category: "Physical", power: 100, why: "Main Fire attack, with a 50% chance to burn.", how: "Level-up: Lv. 43. Known when caught." },
      { name: "Earthquake", type: "Ground", category: "Physical", power: 100, why: "Hits Rock, Electric and Fire types: Brock, Lt. Surge, Red's Pikachu.", how: "TM26: Victory Road.", unlock: { label: "Victory Road", href: `${johto}#victory-road-and-the-league` } },
      { name: "Roost", type: "Flying", category: "Status", why: "Heals half its HP.", how: "TM51: reward for beating Falkner.", unlock: { label: "Falkner · Gym 1", href: `${johto}#violet-city-and-route-32` } },
      { name: "Extrasensory", type: "Psychic", category: "Special", power: 80, why: "Hits Fighting and Poison types.", how: "Level-up: Lv. 23. Known when caught." },
    ],
    alternative: `Brave Bird (its Lv. 15 move) from the ${relearner} gives a strong Flying attack in place of Extrasensory.`,
  },
  {
    id: "donphan",
    name: "Donphan",
    types: ["Ground"],
    role: "Physical Ground attacker and bulky Rock-type check. Handles Lt. Surge, Brock, Blaine and Red's Pikachu.",
    obtain: "Catch Phanpy on Route 45 (Lv. 20, HeartGold only). Evolves into Donphan at Lv. 25.",
    earlyMoves: "Use the Ground move your Phanpy arrives with until Earthquake at Lv. 46. Phanpy's own learnset isn't checked here.",
    moves: [
      { name: "Earthquake", type: "Ground", category: "Physical", power: 100, why: "Main Ground attack.", how: "Level-up: Lv. 46. This leaves TM26 for Ho-Oh." },
      { name: "Rock Slide", type: "Rock", category: "Physical", power: 75, why: "Hits Flying, Fire and Ice types.", how: "TM80: reward for beating Brock (Kanto).", unlock: { label: "Brock · Kanto", href: `${kanto}#snorlax-and-pewter-city` } },
      { name: "Fire Fang", type: "Fire", category: "Physical", power: 65, why: "Hits Grass, Ice, Bug and Steel types.", how: `Donphan Lv. 1 move: teach it at the ${relearner}.` },
      { name: "Thunder Fang", type: "Electric", category: "Physical", power: 65, why: "Hits Water types, and Flying types, which are immune to Earthquake.", how: `Donphan Lv. 1 move: teach it at the ${relearner}.` },
    ],
    alternative: "Gunk Shot from the Battle Frontier move tutors (paid in BP).",
  },
];
