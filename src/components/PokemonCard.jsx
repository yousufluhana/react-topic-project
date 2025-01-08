import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { HeartIcon } from "@heroicons/react/24/outline";
import { HeartIcon as HeartSolidIcon } from "@heroicons/react/24/solid";

function PokemonCard({ pokemon }) {
  const [isFavorite, setIsFavorite] = useState(false);

  useEffect(() => {
    const favorites = JSON.parse(localStorage.getItem("favorites") || "[]");
    setIsFavorite(favorites.includes(pokemon.name));
  }, [pokemon.name]);

  const toggleFavorite = (e) => {
    e.preventDefault();
    const favorites = JSON.parse(localStorage.getItem("favorites") || "[]");
    let newFavorites;

    if (isFavorite) {
      newFavorites = favorites.filter((name) => name !== pokemon.name);
    } else {
      newFavorites = [...favorites, pokemon.name];
    }

    localStorage.setItem("favorites", JSON.stringify(newFavorites));
    setIsFavorite(!isFavorite);

    // Dispatch custom event to update favorites count
    window.dispatchEvent(new Event("favoritesUpdated"));
  };

  return (
    <Link to={`/pokemon/${pokemon.name}`} className="block">
      <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow p-4">
        <div className="relative">
          <img
            src={pokemon.sprites.front_default}
            alt={pokemon.name}
            className="w-32 h-32 mx-auto"
          />
          <button
            onClick={toggleFavorite}
            className="absolute top-0 right-0 p-2"
          >
            {isFavorite ? (
              <HeartSolidIcon className="h-6 w-6 text-red-600" />
            ) : (
              <HeartIcon className="h-6 w-6 text-gray-400" />
            )}
          </button>
        </div>
        <h2 className="text-xl font-semibold text-center capitalize mt-2">
          {pokemon.name}
        </h2>
        <div className="flex justify-center gap-2 mt-2">
          {pokemon.types.map((type) => (
            <span
              key={type.type.name}
              className="px-2 py-1 rounded text-sm text-white bg-red-500"
            >
              {type.type.name}
            </span>
          ))}
        </div>
      </div>
    </Link>
  );
}

export default PokemonCard;
