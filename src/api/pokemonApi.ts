// A TypeScript module to interact with the PokeAPI and fetch Pokémon data

// Define the Pokemon type
export type Pokemon = {
  name: string;
  url: string;
};

// Function to fetch all Pokémon with pagination handling
export const fetchAllPokemon = async (): Promise<Pokemon[]> => {
  let allPokemon: Pokemon[] = [];
  let url = "https://pokeapi.co/api/v2/pokemon?limit=100";

  while (url) {
    const response = await fetch(url);
    if (!response.ok)
      throw new Error(`Error fetching data: ${response.statusText}`);
    const json = await response.json();
    allPokemon = allPokemon.concat(json.results);
    url = json.next;
  }

  return allPokemon;
};

// Define types for detailed Pokémon information
export type NamedAPIResource = {
  name: string;
  url: string;
};

// Define types for Pokémon abilities, types and sprites
export type PokemonAbility = {
  ability: NamedAPIResource;
  is_hidden: boolean;
  slot: number;
};

// Define type for Pokémon types
export type PokemonType = {
  slot: number;
  type: NamedAPIResource;
};

// Define type for Pokémon sprites
export type PokemonSprites = {
  front_default: string | null;
  back_default?: string | null;
  [key: string]: any;
};

// Define type for detailed Pokémon data
export type PokemonDetailType = {
  id: number;
  name: string;
  base_experience?: number;
  height?: number;
  weight?: number;
  abilities: PokemonAbility[];
  sprites: PokemonSprites;
  types: PokemonType[];
  moves?: { move: NamedAPIResource }[];
  species?: NamedAPIResource;
  forms?: NamedAPIResource[];
  [k: string]: any;
};

// In-memory cache for detailed Pokémon data
const detailCache: Record<string, PokemonDetailType> = {};

// Fetch detailed Pokémon, cached in-memory
// If the Pokémon is already in the cache, return it immediately
export const fetchPokemonDetail = async (name: string): Promise<PokemonDetailType> => {
  if (!name) throw new Error("Missing Pokémon name");

  // Return cached value if present
  if (detailCache[name]) {
    return detailCache[name];
  }

  const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${name}`);
  if (!res.ok) {
    throw new Error(`Error fetching detail: ${res.statusText}`);
  }
  const data: PokemonDetailType = await res.json();

  // Save to cache and return
  detailCache[name] = data;
  return data;
};

// Clear the detail cache
export const clearDetailCache = (): void => {
  for (const k in detailCache) {
    if (Object.prototype.hasOwnProperty.call(detailCache, k)) { 
      delete detailCache[k];
    }
  }
};
