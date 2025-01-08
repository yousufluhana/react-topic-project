import { useEffect, useState } from "react";
import PokemonCard from "../components/PokemonCard";

function Favorites() {
  const [favorites, setFavorites] = useState([]);
  const [pokemonData, setPokemonData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadFavorites = async () => {
      const savedFavorites = JSON.parse(
        localStorage.getItem("favorites") || "[]"
      );
      setFavorites(savedFavorites);

      if (savedFavorites.length === 0) {
        setLoading(false);
        return;
      }

      try {
        const pokemonPromises = savedFavorites.map(async (name) => {
          try {
            const response = await fetch(
              `https://pokeapi.co/api/v2/pokemon/${name}`
            );
            if (!response.ok) {
              throw new Error(`Failed to fetch data for Pokémon: ${name}`);
            }
            return await response.json();
          } catch (error) {
            console.error(error);
            return null; // Return null for failed requests
          }
        });

        const results = await Promise.all(pokemonPromises);
        setPokemonData(results.filter((pokemon) => pokemon !== null)); // Filter out failed requests
      } catch (error) {
        console.error("Error fetching favorite Pokémon:", error);
      } finally {
        setLoading(false);
      }
    };

    loadFavorites();
  }, []);

  if (loading) {
    return <div className="text-center mt-8">Loading...</div>;
  }

  if (pokemonData.length === 0) {
    return (
      <div className="text-center mt-8">
        <h2 className="text-2xl font-bold mb-4">No Favorite Pokémon Yet!</h2>
        <p>Start adding some Pokémon to your favorites.</p>
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">Your Favorite Pokémon</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {pokemonData.map((pokemon) => (
          <PokemonCard key={pokemon.id} pokemon={pokemon} />
        ))}
      </div>
    </div>
  );
}

export default Favorites;
