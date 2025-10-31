// A React component to display detailed information about a single Pokémon

import React, { useState } from "react";

// useParams for route params, Link for navigation
import { useParams, Link } from "react-router-dom";
import { fetchPokemonDetail, PokemonDetailType } from "../api/pokemonApi"; // import the fetch function and type

import styles from "./PokemonDetail.module.css";

// A component to display detailed info about a single Pokémon
const PokemonDetail: React.FC = () => {
  // Get the Pokémon name from route parameters
  const { name } = useParams<{ name: string }>();

  // State for Pokémon data, loading and error
  const [pokemon, setPokemon] = useState<PokemonDetailType | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // State for showing and hiding Pokémon moves
  const [showMoves, setShowMoves] = useState(false);

  // Fetch Pokémon details when name changes
  React.useEffect(() => {
    let cancelled = false;

    async function fetchPokemon() {
      setLoading(true);
      setError(null);

      // Handle if name is missing
      if (!name) {
        setPokemon(null);
        setError(null);
        setLoading(false);
        return;
      }

      try {
        const data = await fetchPokemonDetail(name);
        if (!cancelled) setPokemon(data);
      } catch (err: any) {
        if (!cancelled) setError(err.message || "Unknown error");
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    // fetch the Pokémon details
    fetchPokemon();

    // Cleanup function t
    return () => {
      cancelled = true;
    };
  }, [name]); // dependency on name

  // Conditional rendering based on fetch state
  if (loading) return <div>Loading Pokémon details...</div>;
  if (error) return <div>Error: {error}</div>;
  if (!pokemon) return <div>No data available</div>;

  // Render Pokémon details
  return (
    <div className={styles.detailContainer}>
      <h1 className={styles.pokemonName}>{pokemon.name}</h1>
      <img
        src={pokemon.sprites.front_default ?? ""}
        alt={pokemon.name}
        className={styles.pokemonImage}
      />

      {pokemon.base_experience && (
        <p>Base Experience: {pokemon.base_experience}</p>
      )}
      {pokemon.height && <p>Height: {pokemon.height}</p>}
      {pokemon.weight && <p>Weight: {pokemon.weight}</p>}

      <section className={styles.section}>
        <h3>Types:</h3>
        {pokemon.types.map((t) => (
          <span key={t.slot} className={styles.typeBadge}>
            {t.type.name}
          </span>
        ))}
      </section>

      <section className={styles.section}>
        <h3>Abilities:</h3>
        {pokemon.abilities.map((a) => (
          <span key={a.slot} className={styles.abilityBadge}>
            {a.ability.name} {a.is_hidden ? "(hidden)" : ""}
          </span>
        ))}
      </section>

      <section className={styles.section}>
        {pokemon.species && (
          <p>
            <strong>Species:</strong> {pokemon.species.name}
          </p>
        )}
        {pokemon.form && (
          <p>
            <strong>Form:</strong> {pokemon.form.name}
          </p>
        )}
      </section>

      <section className={styles.section}>
        <button
          className={styles.showMovesButton}
          onClick={() => setShowMoves((prev) => !prev)}
        >
          {showMoves ? "Hide Moves" : "Show Moves"}
        </button>

        {showMoves && (
          <div className={styles.movesContainer}>
            {pokemon.moves && pokemon.moves.length > 0 ? (
              <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                {pokemon.moves.slice(0, 50).map((m, idx) => (
                  <li key={idx} style={{ textTransform: "capitalize" }}>
                    • {m.move.name}
                  </li>
                ))}
              </ul>
            ) : (
              <p>No moves available</p>
            )}
          </div>
        )}
      </section>

      <Link to="/" className={styles.backLink}>
        &larr; Back to list
      </Link>
    </div>
  );
};

export default PokemonDetail;
