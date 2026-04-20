import axios from 'axios';

const BASE_URL = 'https://api.openweathermap.org/data/2.5/weather';
const API_KEY = process.env.EXPO_PUBLIC_WEATHER_API_KEY;

export const fetchWeather = async city => {
  if (!city.trim()) {
    throw new Error('Please enter a city name.');
  }

  if (!API_KEY) {
    throw new Error('Missing API key. Add EXPO_PUBLIC_WEATHER_API_KEY to your .env file.');
  }

  try {
    const response = await axios.get(BASE_URL, {
      params: {
        appid: API_KEY,
        q: city,
        units: 'metric',
      },
    });

    return response.data;
  } catch (error) {
    if (error.response?.data?.message) {
      throw new Error(error.response.data.message);
    }

    throw new Error('Could not fetch weather data right now.');
  }
};
