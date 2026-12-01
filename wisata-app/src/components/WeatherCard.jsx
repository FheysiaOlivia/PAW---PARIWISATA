import { useState } from 'react'

function WeatherCard({ weather }) {
  const [showDetails, setShowDetails] = useState(false)

  const temperature = weather
    ? Math.round(weather.main.temp)
    : 30

  const feelsLike = weather
    ? Math.round(weather.main.feels_like)
    : 33

  const description = weather
    ? weather.weather[0].description
    : 'Cerah Berawan'

  const humidity = weather
    ? weather.main.humidity
    : 70

  const windSpeed = weather
    ? (weather.wind.speed * 3.6).toFixed(1)
    : 10

  // Menentukan ikon berdasarkan kondisi cuaca dari API
  const weatherCondition = weather
    ? weather.weather[0].main
    : 'Clouds'

  let weatherIcon = '☁️'

  if (weatherCondition === 'Clear') {
    weatherIcon = '☀️'
  } else if (
    weatherCondition === 'Rain' ||
    weatherCondition === 'Drizzle'
  ) {
    weatherIcon = '🌧️'
  } else if (weatherCondition === 'Thunderstorm') {
    weatherIcon = '⛈️'
  } else if (weatherCondition === 'Snow') {
    weatherIcon = '❄️'
  } else if (weatherCondition === 'Atmosphere') {
    weatherIcon = '🌫️'
  } else if (weatherCondition === 'Clouds') {
    weatherIcon = '☁️'
  }

  return (
    <section className="weather-section">
      <div className="weather-widget">
        <button
          className="weather-mini"
          onClick={() => setShowDetails(!showDetails)}
          aria-expanded={showDetails}
        >
          <span className="weather-mini-icon">{weatherIcon}</span>

          <span className="weather-mini-info">
            <strong>{temperature}°C</strong>
            <small>Palembang</small>
          </span>

          <span className="weather-mini-arrow">
            {showDetails ? '⌃' : '⌄'}
          </span>
        </button>

        {showDetails && (
          <div className="weather-popup">
            <p className="weather-popup-title">
              Cuaca Palembang
            </p>

            <div className="weather-popup-main">
              <span>{weatherIcon}</span>
              <div>
                <h2>{temperature}°C</h2>
                <p>{description}</p>
              </div>
            </div>

            <div className="weather-popup-details">
              <p>
                <span>Terasa seperti</span>
                <strong>{feelsLike}°C</strong>
              </p>

              <p>
                <span>Kelembapan</span>
                <strong>{humidity}%</strong>
              </p>

              <p>
                <span>Kecepatan angin</span>
                <strong>{windSpeed} km/jam</strong>
              </p>
            </div>

            <small className="weather-location">
              Palembang, Sumatera Selatan
            </small>
          </div>
        )}
      </div>
    </section>
  )
}

export default WeatherCard
