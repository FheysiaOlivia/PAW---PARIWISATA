import { useState, useEffect } from 'react'
import '../App.css'
import Navbar from '../components/Navbar'
import DestinationCard from '../components/DestinationCard'
import SearchBar from '../components/SearchBar'
import { getWeather } from '../services/weatherService'
import WeatherCard from '../components/WeatherCard'


const destinations = [
  {
    id: 1,
    name: 'Jembatan Ampera',
    category: 'Ikon Kota',
    location: 'Seberang Ulu, Palembang',
    emoji: '🌉',
    image: '/images/Ampera.jpg',
    description: 'Ikon terkenal Kota Palembang yang menjadi daya tarik wisata.'
  },
  {
    id: 2,
    name: 'Pulau Kemaro',
    category: 'Wisata Sejarah',
    location: 'Sungai Musi, Palembang',
    emoji: '🏯',
    image: '/images/Pulau Kemaro.jpg',
    description: 'Pulau kecil dengan sejarah dan budaya yang menarik.'
  },
  {
    id: 3,
    name: 'Benteng Kuto Besak',
    category: 'Wisata Sejarah',
    location: 'Ilir Barat I, Palembang',
    emoji: '🏛️',
    image: '/images/Benteng Kuto Besak.jpg',
    description: 'Bangunan bersejarah yang berada di tepi Sungai Musi.'
  },
  {
    id: 4,
    name: 'Masjid Cheng Ho',
    category: 'Wisata Religi',
    location: 'Jakabaring, Palembang',
    emoji: '🕌',
    image: '/images/Masjid Cheng Ho.jpg',
    description: 'Masjid dengan perpaduan arsitektur Tionghoa dan Islam.'
  },
  {
  id: 5,
  name: 'Taman Wisata Alam Punti Kayu',
  category: 'Wisata Alam',
  location: 'Sukarami, Palembang',
  emoji: '🌳',
  image: '/images/Punti Kayu.jpg',
  description: 'Kawasan wisata alam dengan hutan pinus dan suasana yang asri.'
}
]

function Home() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('Semua')
  const [weather, setWeather] = useState(null)

  useEffect(() => {
    async function fetchWeather() {
      const data = await getWeather()

      if (data) {
        setWeather(data)
      }
    }

    fetchWeather()
  }, [])

  const filteredDestinations = destinations.filter((destination) => {
  const matchesSearch =
  destination.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
  destination.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
  destination.category.toLowerCase().includes(searchTerm.toLowerCase())

  const matchesCategory =
    selectedCategory === 'Semua' ||
    destination.category === selectedCategory

  return matchesSearch && matchesCategory
})

  return (
    <>
      <Navbar />

      <header className="hero">
        <div className="hero-content">
          <p className="hero-label">JELAJAHI KOTA PEMPEK</p>
          <h1>Temukan Pesona Wisata <span>Palembang</span></h1>
          <p className="hero-description">
            Jelajahi berbagai destinasi menarik, wisata sejarah,
            budaya, dan kuliner khas Kota Palembang.
          </p>

          <a href="#destinasi" className="hero-button">
            Jelajahi Sekarang →
          </a>
        </div>
      </header>

      <WeatherCard weather={weather} />
      <main>
        <SearchBar
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
        />

        <section className="destination-section" id="destinasi">
          <div className="section-heading">
            <div>
              <p className="section-label">DESTINASI PILIHAN</p>
              <h2>Jelajahi Wisata Palembang</h2>
              <p>Tempat menarik yang wajib kamu kunjungi.</p>
            </div>

            <a href="/destinasi" className="see-all">
              Lihat Semua →
            </a>
          </div>

          <div className="destination-grid">
            {filteredDestinations.length > 0 ? (
              filteredDestinations.map((destination, index) => (
                <DestinationCard
                  key={index}
                  destination={destination}
                />
              ))
            ) : (
              <p className="no-destination">Destinasi wisata tidak ditemukan.</p>
            )}
          </div>
        </section>

        <section className="about-section" id="tentang">
          <p className="section-label">TENTANG KAMI</p>
          <h2>Kenali Lebih Dekat Kota Palembang</h2>
          <p>
            ExplorePalembang merupakan platform informasi wisata
            yang membantu kamu menemukan berbagai destinasi menarik
            di Kota Palembang.
          </p>
        </section>
      </main>

      <footer className="footer">
        <h3>ExplorePalembang.</h3>
        <p>Temukan pengalaman wisata terbaik di Kota Palembang.</p>
        <p>© 2026 ExplorePalembang. All rights reserved.</p>
      </footer>
    </>
  )
}

export default Home
