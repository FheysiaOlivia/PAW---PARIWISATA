
import './App.css'

const destinations = [
  {
    name: 'Jembatan Ampera',
    category: 'Ikon Kota',
    location: 'Seberang Ulu, Palembang',
    emoji: '🌉',
    description: 'Ikon terkenal Kota Palembang yang menjadi daya tarik wisata.'
  },
  {
    name: 'Pulau Kemaro',
    category: 'Wisata Sejarah',
    location: 'Sungai Musi, Palembang',
    emoji: '🏯',
    description: 'Pulau kecil dengan sejarah dan budaya yang menarik.'
  },
  {
    name: 'Benteng Kuto Besak',
    category: 'Wisata Sejarah',
    location: 'Ilir Barat I, Palembang',
    emoji: '🏛️',
    description: 'Bangunan bersejarah yang berada di tepi Sungai Musi.'
  },
  {
    name: 'Masjid Cheng Ho',
    category: 'Wisata Religi',
    location: 'Jakabaring, Palembang',
    emoji: '🕌',
    description: 'Masjid dengan perpaduan arsitektur Tionghoa dan Islam.'
  }
]

function App() {
  return (
    <>
      <nav className="navbar">
        <div className="nav-container">
          <a href="#" className="brand">
            Explore<span>Palembang.</span>
          </a>

          <div className="nav-links">
            <a href="#" className="active">Home</a>
            <a href="#destinasi">Destinasi</a>
            <a href="#tentang">Tentang</a>
          </div>

          <div className="nav-auth">
            <a href="#" className="login">Login</a>
            <a href="#" className="register">Daftar</a>
          </div>
        </div>
      </nav>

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

      <main>
        <section className="search-section">
          <div>
            <h2>Mau ke mana hari ini?</h2>
            <p>Temukan destinasi wisata favoritmu di Palembang.</p>
          </div>

          <div className="search-box">
            <input
              type="text"
              placeholder="Cari tempat wisata..."
            />
            <button type="button">Cari Wisata</button>
          </div>
        </section>

        <section className="destination-section" id="destinasi">
          <div className="section-heading">
            <div>
              <p className="section-label">DESTINASI PILIHAN</p>
              <h2>Jelajahi Wisata Palembang</h2>
              <p>Tempat menarik yang wajib kamu kunjungi.</p>
            </div>
            <a href="#destinasi" className="see-all">Lihat Semua →</a>
          </div>

          <div className="destination-grid">
            {destinations.map((destination, index) => (
              <div className="destination-card" key={index}>
                <div className="destination-image">
                  <span>{destination.emoji}</span>
                  <small>{destination.category}</small>
                </div>

                <div className="destination-info">
                  <h3>{destination.name}</h3>
                  <p className="location">
                    📍 {destination.location}
                  </p>
                  <p>{destination.description}</p>
                  <a href="#destinasi">Lihat Detail →</a>
                </div>
              </div>
            ))}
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

export default App
