// Component to display a list of Pokémon using the PokemonCard component

import React from "react";
import PokemonCard from "./PokemonCard";
import { useFetch } from "../hooks/useFetchPokemon"; // import the custom hook
import { fetchAllPokemon, Pokemon } from "../api/pokemonApi"; // import the fetch function and type
import styles from "./PokemonList.module.css";

// component to display a list of Pokémon
const PokemonList: React.FC = () => {
  const { data, loading, error } = useFetch<Pokemon[]>(fetchAllPokemon);

  // Conditional rendering based on the fetch state
  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;
  if (!data || data.length === 0) return <div>No data available</div>;

  // Render the list of Pokémon cards
  return (
    <div className={styles.listContainer}>
      {data.map((p, index) => (
        <PokemonCard key={p.name} pokemon={p} index={index} />
      ))}
    </div>
  );
};

export default PokemonList;
