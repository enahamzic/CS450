# Weather App

Simple Expo weather app using:
- `axios`
- `async/await`
- `.env` for API key

## Setup
1. Copy `.env.example` to `.env`
2. Add your WeatherAPI key:

```zsh
EXPO_PUBLIC_WEATHER_API_KEY=your_key_here
```

3. Start the app:

```zsh
npm install
npm start
```

## Structure
- `App.js` - app layout
- `components/Header.js` - top title
- `components/Main.js` - search, loading, error, async fetch
- `components/WeatherCard.js` - weather display
- `components/Footer.js` - simple footer text
- `services/weatherService.js` - axios API call
