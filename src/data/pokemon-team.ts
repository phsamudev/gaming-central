// Shapes for a Pokémon guide's team data. Used by TeamTable, Moveset and Matchups.
import type { PokemonType } from "./pokemon-types";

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
  types: [PokemonType] | [PokemonType, PokemonType];
  role: string;
  obtain: string;
  earlyMoves: string;
  moves: Move[];
  alternative?: string;
}
