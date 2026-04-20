import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';

const WeatherCard = ({ weather }) => {
  if (!weather) {
    return null;
  }

  const weatherInfo = weather.weather?.[0];
  const iconUrl = weatherInfo?.icon
    ? `https://openweathermap.org/img/wn/${weatherInfo.icon}@2x.png`
    : null;

  return (
    <View style={styles.card}>
      <Text style={styles.city}>{weather.name}, {weather.sys?.country}</Text>
      <Text style={styles.temp}>{Math.round(weather.main?.temp)}°C</Text>
      {iconUrl ? <Image source={{ uri: iconUrl }} style={styles.icon} /> : null}
      <Text style={styles.condition}>{weatherInfo?.description}</Text>
      <Text style={styles.detail}>Humidity: {weather.main?.humidity}%</Text>
      <Text style={styles.detail}>Wind: {weather.wind?.speed} m/s</Text>
      <Text style={styles.detail}>Feels Like: {Math.round(weather.main?.feels_like)}°C</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    width: '100%',
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 20,
    marginTop: 20,
    alignItems: 'center',
  },
  city: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 10,
    textAlign: 'center',
  },
  temp: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#0f172a',
  },
  icon: {
    width: 64,
    height: 64,
    marginVertical: 10,
  },
  condition: {
    fontSize: 18,
    marginBottom: 12,
  },
  detail: {
    fontSize: 16,
    marginBottom: 4,
  },
});

export default WeatherCard;
