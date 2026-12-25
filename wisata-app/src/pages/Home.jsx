import { useState, useEffect } from 'react'
import '../App.css'
import Navbar from '../components/Navbar'
import DestinationCard from '../components/DestinationCard'
import SearchBar from '../components/SearchBar'
import { getWeather } from '../services/weatherService'
import WeatherCard from '../components/WeatherCard'
import { Link } from 'react-router-dom'
import CulinaryCarousel from '../components/CulinaryCarousel'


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

        <WeatherCard weather={weather} />
      </header>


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
              <p className="section-label">YOUR NEXT ADVENTURE</p>
              <h2>Jelajahi Keindahan Kota Pempek</h2>
              <p>Mulai perjalananmu mengenal pesona sejarah, budaya, dan alam khas Palembang</p>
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

      </main>

            {/* MENGENAL PALEMBANG */}
      
{/* MENGENAL PALEMBANG */}
<section className="about-preview">
  <div className="about-preview-image">
    <img
      src="https://i.pinimg.com/1200x/d6/1a/c9/d61ac90b8bc7efeb5a22c8a913b9fde5.jpg"
      alt="Panorama Kota Palembang"
    />
  </div>

  <div className="about-preview-content">
    <span>MENGENAL KOTA PEMPEK</span>

    <h2>Mengenal Palembang Lebih Dekat</h2>

    <p>
      Palembang merupakan salah satu kota tertua di Indonesia
      yang memiliki kekayaan sejarah, budaya, dan keindahan alam.
      Terletak di tepi Sungai Musi, kota ini menawarkan berbagai
      cerita dan pengalaman menarik yang menjadikannya salah satu
      tujuan wisata di Sumatera Selatan.
    </p>
  </div>

  <div className="palembang-highlights">
    <div className="highlight-item">
      <img src="https://i.pinimg.com/736x/d1/3e/e7/d13ee7683ad8e45d1ffde458524fcf83.jpg" alt="Sungai Musi" />
      <h3>Sungai Musi</h3>
      <p>
        Sungai yang menjadi bagian penting dari kehidupan
        dan perkembangan Kota Palembang.
      </p>
    </div>

    <div className="highlight-item">
      <img src="https://i.pinimg.com/736x/01/ff/22/01ff2225443a5808eb99081ec918a96b.jpg" alt="Sejarah Palembang" />
      <h3>Jejak Sejarah</h3>
      <p>
        Menyimpan kisah kejayaan Kerajaan Sriwijaya
        dan sejarah Kesultanan Palembang.
      </p>
    </div>

    <div className="highlight-item">
      <img src="https://i.pinimg.com/736x/7a/00/36/7a0036b3160ab59b1bda2c3910388098.jpg" alt="Budaya Palembang" />
      <h3>Warisan Budaya</h3>
      <p>
        Memiliki kekayaan tradisi dan kerajinan khas,
        salah satunya kain songket.
      </p>
    </div>
  </div>
</section>

<CulinaryCarousel />

      <footer className="footer">
        <h3 className="footer-brand">Explore<span>Palembang</span></h3>
        <p>Temukan pengalaman wisata terbaik di Kota Palembang.</p>
        <p>© 2026 ExplorePalembang. All rights reserved.</p>
      </footer>
    </>
  )
}

export default Home
