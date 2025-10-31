// A card component to display individual Pokémon information

import React from "react";
import { Link } from "react-router-dom";
import { Pokemon } from "../api/pokemonApi";
import styles from "./PokemonCard.module.css";

// Props type for the PokemonCard component
type Props = {
  pokemon: Pokemon; // The Pokémon data to display
  index: number; // The index of the Pokémon in the list
};

// A card component to display individual Pokémon information
const PokemonCard: React.FC<Props> = ({ pokemon, index }) => (
  <div className={styles.card}>
    <Link className={styles.link} to={`/pokemon/${pokemon.name}`}>
      {index + 1}. {pokemon.name}
    </Link>
  </div>
);

export default PokemonCard;
