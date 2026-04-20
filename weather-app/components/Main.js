import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, Pressable, ActivityIndicator } from 'react-native';
import WeatherCard from './WeatherCard';
import { fetchWeather } from '../services/weatherService';

const Main = () => {
  const [city, setCity] = useState('');
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSearch = async () => {
    try {
      setLoading(true);
      setError('');

      const data = await fetchWeather(city);
      setWeather(data);
    } catch (fetchError) {
      setWeather(null);
      setError(fetchError.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.main}>
      <Text style={styles.title}>Search Weather</Text>

      <TextInput
        style={styles.input}
        placeholder="Enter city name"
        value={city}
        onChangeText={setCity}
        autoCapitalize="words"
      />

      <Pressable style={styles.button} onPress={handleSearch}>
        <Text style={styles.buttonText}>Get Weather</Text>
      </Pressable>

      {loading && <ActivityIndicator size="large" color="#0f172a" style={styles.loader} />}

      {error ? <Text style={styles.error}>{error}</Text> : null}

      <WeatherCard weather={weather} />
    </View>
  );
};

const styles = StyleSheet.create({
  main: {
    flex: 1,
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 16,
    color: '#0f172a',
  },
  input: {
    backgroundColor: '#ffffff',
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 16,
  },
  button: {
    backgroundColor: '#0284c7',
    paddingVertical: 12,
    borderRadius: 10,
    marginTop: 12,
    alignItems: 'center',
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  loader: {
    marginTop: 20,
  },
  error: {
    marginTop: 16,
    color: '#b91c1c',
    fontSize: 15,
  },
});

export default Main;