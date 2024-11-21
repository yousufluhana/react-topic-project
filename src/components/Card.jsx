import { useWeather } from "../context/Weather";

const Card = () => {
  const weather = useWeather();

  return (
    <div className="card">
      <img src={weather?.data?.current?.condition?.icon} alt="Icon" />
      <h1>{weather?.data?.current?.temp_c} deg</h1>
      <h3>
        {weather?.data?.location?.name}, {weather?.data?.location?.country}
      </h3>
    </div>
  );
};

export default Card;
