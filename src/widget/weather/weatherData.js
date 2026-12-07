import { ref } from 'vue';
import { remoteEndpoints } from '../../../app/config/remoteEndpoints.js';

export const temperature = ref(null);
export const weatherDescription = ref(null);
export const weatherIconUrl = ref(null);
const storedCity =
  typeof localStorage !== 'undefined'
    ? localStorage.getItem('selectedCity')
    : '';
export const city = ref(storedCity || 'Kyiv');
export const weatherError = ref('');

export const fetchWeatherData = async (
  selectedCity = city.value,
  apiKey = ''
) => {
  weatherError.value = '';

  if (!apiKey) {
    weatherError.value = 'Weather API key is not configured.';
    return;
  }

  try {
    const response = await fetch(
      remoteEndpoints.buildOpenWeatherCurrentUrl({
        city: selectedCity,
        apiKey,
      })
    );

    if (!response.ok) {
      throw new Error(`Weather API request failed: ${response.status}`);
    }

    const data = await response.json();
    if (
      typeof data?.main?.temp !== 'number' ||
      typeof data?.weather?.[0]?.icon !== 'string'
    ) {
      throw new Error('Unexpected weather API response shape.');
    }

    temperature.value = Math.round(data.main.temp);
    weatherDescription.value = data.weather[0].main;
    weatherIconUrl.value = remoteEndpoints.buildOpenWeatherIconUrl(
      data.weather[0].icon
    );
    city.value = selectedCity;
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem('selectedCity', selectedCity);
    }
  } catch (error) {
    console.error('Error fetching weather data:', error);
    weatherError.value = 'Unable to load weather right now.';
  }
};

export const chooseLocation = (apiKey = '') => {
  if (typeof window === 'undefined') return;

  const selectedCity = prompt('Please enter a city:');
  if (selectedCity) {
    fetchWeatherData(selectedCity, apiKey);
  }
};
