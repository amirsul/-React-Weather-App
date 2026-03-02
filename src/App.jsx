import { useState, useEffect } from 'react';
import { getWeather } from './services/weatherService';

const App = () => {
  const [weatherData, setWeatherData] = useState({});
  const [city, setCity] = useState('New York');
  const [inputValue, setInputValue] = useState('');

  useEffect(() => {
    getWeather(city)
      .then((data) => setWeatherData(data))
      .catch((err) => console.log(err));
  }, [city]);

  return (
    <div>
      <h1>Weather App</h1>

      <div>
        <input
          type="text"
          placeholder="Enter city, zip, or landmark"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
        />
        <button onClick={() => setCity(inputValue)}>Search</button>
      </div>

      {weatherData?.main ? (
        <div>
          <h2>{city} Weather</h2>
          <p>Temperature: {weatherData.main.temp}°F</p>
          <p>Feels like: {weatherData.main.feels_like}°F</p>
          <p>Humidity: {weatherData.main.humidity}%</p>
          <p>Condition: {weatherData.weather[0].description}</p>
          <img
            src={`http://openweathermap.org/img/wn/${weatherData.weather[0].icon}@2x.png`}
            alt={weatherData.weather[0].description}
          />
        </div>
      ) : (
        <p>Loading weather...</p>
      )}
    </div>
  );
};

export default App;