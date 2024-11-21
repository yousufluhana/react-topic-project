const baseUrl =
  "https://api.weatherapi.com/v1/current.json?key=a853179fcc294b4f9e691118242011";

export const getWeatherDataForCity = async (city) => {
  const response = await fetch(`${baseUrl}&q=${city}&aqi=yes`);
  return await response.json();
};

export const getWeatherDataForLocation = async (lat, lan) => {
  const response = await fetch(`${baseUrl}&q=${lat},${lan}&aqi=yes`);
  return await response.json();
};
