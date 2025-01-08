import { useState, useEffect } from "react";
import PokemonCard from "../components/PokemonCard";
import SearchBar from "../components/SearchBar";

function Home() {
  const [pokemon, setPokemon] = useState([]);
  const [filteredPokemon, setFilteredPokemon] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [sortBy, setSortBy] = useState("name");
  const [selectedType, setSelectedType] = useState("all");
  const pokemonPerPage = 12;

  useEffect(() => {
    const fetchPokemon = async () => {
      try {
        const response = await fetch(
          "https://pokeapi.co/api/v2/pokemon?limit=151"
        );
        const data = await response.json();
        const results = await Promise.all(
          data.results.map(async (pokemon) => {
            const res = await fetch(pokemon.url);
            return res.json();
          })
        );
        setPokemon(results);
        setFilteredPokemon(results);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching pokemon:", error);
        setLoading(false);
      }
    };

    fetchPokemon();
  }, []);

  const handleSearch = (searchTerm) => {
    filterAndSortPokemon(searchTerm, selectedType, sortBy);
  };

  const handleSort = (sortType) => {
    setSortBy(sortType);
    filterAndSortPokemon("", selectedType, sortType);
  };

  const handleTypeFilter = (type) => {
    setSelectedType(type);
    filterAndSortPokemon("", type, sortBy);
  };

  const filterAndSortPokemon = (searchTerm, type, sort) => {
    let filtered = [...pokemon];

    // Apply search filter
    if (searchTerm) {
      filtered = filtered.filter((p) =>
        p.name.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Apply type filter
    if (type && type !== "all") {
      filtered = filtered.filter((p) =>
        p.types.some((t) => t.type.name === type)
      );
    }

    // Apply sorting
    filtered.sort((a, b) => {
      switch (sort) {
        case "name":
          return a.name.localeCompare(b.name);
        case "id":
          return a.id - b.id;
        case "attack":
          return b.stats[1].base_stat - a.stats[1].base_stat;
        case "defense":
          return b.stats[2].base_stat - a.stats[2].base_stat;
        default:
          return 0;
      }
    });

    setFilteredPokemon(filtered);
    setCurrentPage(1);
  };

  const indexOfLastPokemon = currentPage * pokemonPerPage;
  const indexOfFirstPokemon = indexOfLastPokemon - pokemonPerPage;
  const currentPokemon = filteredPokemon.slice(
    indexOfFirstPokemon,
    indexOfLastPokemon
  );

  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  if (loading) {
    return <div className="text-center mt-8">Loading...</div>;
  }

  const types = [
    "all",
    ...new Set(pokemon.flatMap((p) => p.types.map((t) => t.type.name))),
  ];

  return (
    <div>
      <div className="mb-8">
        <SearchBar onSearch={handleSearch} />

        <div className="mt-4 flex flex-wrap gap-4 justify-center">
          <div className="flex items-center gap-2">
            <span className="font-semibold">Sort by:</span>
            <select
              value={sortBy}
              onChange={(e) => handleSort(e.target.value)}
              className="px-3 py-1 border rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
            >
              <option value="name">Name</option>
              <option value="id">Number</option>
              <option value="attack">Attack</option>
              <option value="defense">Defense</option>
            </select>
          </div>

          <div className="flex items-center gap-2">
            <span className="font-semibold">Type:</span>
            <select
              value={selectedType}
              onChange={(e) => handleTypeFilter(e.target.value)}
              className="px-3 py-1 border rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
            >
              {types.map((type) => (
                <option key={type} value={type}>
                  {type.charAt(0).toUpperCase() + type.slice(1)}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {currentPokemon.map((pokemon) => (
          <PokemonCard key={pokemon.id} pokemon={pokemon} />
        ))}
      </div>

      <div className="flex justify-center mt-8 space-x-2">
        {Array.from({
          length: Math.ceil(filteredPokemon.length / pokemonPerPage),
        }).map((_, index) => (
          <button
            key={index}
            onClick={() => paginate(index + 1)}
            className={`px-4 py-2 rounded ${
              currentPage === index + 1
                ? "bg-red-600 text-white"
                : "bg-gray-200"
            }`}
          >
            {index + 1}
          </button>
        ))}
      </div>
    </div>
  );
}

export default Home;
