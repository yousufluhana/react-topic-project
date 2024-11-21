import { useWeather } from "../context/Weather";

const Search = (props) => {
  const weather = useWeather();

  return (
    <input
      className="search"
      type="text"
      placeholder={props.placeholder}
      value={weather.searchCity}
      onChange={(e) => weather.setSearchCity(e.target.value)}
    />
  );
};

export default Search;
