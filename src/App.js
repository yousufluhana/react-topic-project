import { useEffect } from "react";
import "./App.css";
import Button from "./components/Button";
import Card from "./components/Card";
import Search from "./components/Search";
import { useWeather } from "./context/Weather";

function App() {
  const weather = useWeather();

  useEffect(() => {
    weather.fetchCurrentUserLocationData();
  }, []);
  // console.log(weather);

  return (
    <div className="App">
      <Search placeholder="Enter your city" />
      <Button onClick={weather.fetchData} text="Search" />
      <Card />
    </div>
  );
}

export default App;
