
function WeatherCard({ weather }) {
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

  return (
    <section className="weather-section">
      <div className="weather-card">
        <div>
          <p>Cuaca Palembang</p>
          <h2>☀️ {temperature}°C</h2>
          <h3>{description}</h3>
          <span>Palembang, Sumatera Selatan</span>
        </div>

        <div className="weather-details">
          <p>Terasa seperti: {feelsLike}°C</p>
          <p>Kelembapan: {humidity}%</p>
          <p>Angin: {windSpeed} km/jam</p>
        </div>
      </div>
    </section>
  )
}

export default WeatherCard
