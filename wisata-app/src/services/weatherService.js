const API_KEY = 'd0b9375c6b35530345344fe75f7bde64'

const BASE_URL = 'https://api.openweathermap.org/data/2.5/weather'

export async function getWeather() {
  try {
    const response = await fetch(
      `${BASE_URL}?q=Palembang,id&appid=${API_KEY}&units=metric&lang=id`
    )

    if (!response.ok) {
      const errorData = await response.json()
      throw new Error(errorData.message)
    }

    const data = await response.json()

    return data
  } catch (error) {
    console.error('Error mengambil cuaca:', error)
    return null
  }
}