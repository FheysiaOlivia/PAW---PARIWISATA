
import { useParams, useNavigate } from 'react-router-dom'
import '../App.css'
import Navbar from '../components/Navbar'

const destinations = [
  {
    id: 1,
    name: 'Jembatan Ampera',
    category: 'Ikon Kota',
    location: 'Seberang Ulu, Palembang',
    emoji: '🌉',
    image: '/images/Ampera.jpg',
    hours: '24 jam',
    ticketPrice: 'Gratis',
    bestTime: 'Sore hingga malam hari',
    facilities: ['Area parkir', 'Tempat makan', 'Spot foto'],
    description: 'Ikon terkenal Kota Palembang yang menjadi daya tarik wisata.'
  },
  {
    id: 2,
    name: 'Pulau Kemaro',
    category: 'Wisata Sejarah',
    location: 'Sungai Musi, Palembang',
    emoji: '🏯',
    image: '/images/Pulau Kemaro.jpg',
    hours: 'Weekday 08.00–16.00, Weekend 08.00–17.00',
    ticketPrice: 'Gratis',
    bestTime: 'Pagi hingga sore hari',
    facilities: ['Area parkir', 'Tempat makan', 'Toilet', 'Tempat ibadah'],
    description: 'Pulau kecil dengan sejarah dan budaya yang menarik.'
  },
  {
    id: 3,
    name: 'Benteng Kuto Besak',
    category: 'Wisata Sejarah',
    location: 'Ilir Barat I, Palembang',
    emoji: '🏛️',
    image: '/images/Benteng Kuto Besak.jpg',
    hours: 'Pelataran 24 jam',
    ticketPrice: 'Gratis untuk area pelataran',
    bestTime: 'Sore hari',
    facilities: ['Area parkir', 'Tempat makan', 'Spot foto'],
    description: 'Bangunan bersejarah yang berada di tepi Sungai Musi.'
  },
  {
    id: 4,
    name: 'Masjid Cheng Ho',
    category: 'Wisata Religi',
    location: 'Jakabaring, Palembang',
    emoji: '🕌',
    image: '/images/Masjid Cheng Ho.jpg',
    hours: '04.00–21.00',
    ticketPrice: 'Gratis',
    bestTime: 'Pagi atau sore hari',
    facilities: ['Area parkir', 'Toilet', 'Tempat ibadah', 'Area istirahat'],
    description: 'Masjid dengan perpaduan arsitektur Tionghoa dan Islam.'
  },
  {
    id: 5,
    name: 'Taman Wisata Alam Punti Kayu',
    category: 'Wisata Alam',
    location: 'Sukarami, Palembang',
    emoji: '🌳',
    image: '/images/Punti Kayu.jpg',
    hours: 'Weekday 09.00–16.00, Weekend 09.00–17.00',
    ticketPrice: 'Dewasa: Rp15.000 (weekday), Rp25.000 (weekend/libur)',
    bestTime: 'Pagi hari',
    facilities: ['Area parkir', 'Toilet', 'Area bermain', 'Tempat makan', 'Spot foto'],
    description: 'Kawasan wisata alam dengan hutan pinus dan suasana yang asri.'
  }
]

function DetailDestination() {
  const navigate = useNavigate()
  const { id } = useParams()

  const destination = destinations.find(
    (item) => item.id === Number(id)
  )

  if (!destination) {
    return (
      <>
        <Navbar />
        <h2>Destinasi tidak ditemukan.</h2>
        <button onClick={() => navigate('/destinasi')}>
          Kembali ke Destinasi
        </button>
      </>
    )
  }

  return (
    <>
      <Navbar />

      <main className="detail-destination">

        <div className="detail-content">

          {/* FOTO DESTINASI */}
          <div className="detail-image-wrapper">
            <img
              src={destination.image}
              alt={destination.name}
              className="detail-image"
            />

            <span className="detail-image-label">
              ExplorePalembang
            </span>
          </div>

          {/* INFORMASI DESTINASI */}
          <div className="detail-body">

            <p className="detail-category">
              {destination.category}
            </p>

            <h1>{destination.name}</h1>

            <p className="detail-location">
              📍 {destination.location}
            </p>

            <div className="detail-divider"></div>

            {/* DESKRIPSI */}
            <h3 className="detail-subtitle">
              Tentang Destinasi
            </h3>

            <p className="detail-description">
              {destination.description}
            </p>

            {/* INFORMASI KUNJUNGAN */}
            <h3 className="detail-subtitle">
              Informasi Kunjungan
            </h3>

            <div className="info-item">
                <span>🌤️</span>
                <div>
                    <small>Waktu Terbaik Berkunjung</small>
                    <p>{destination.bestTime}</p>
                </div>
            </div>

            <div className="detail-extra-info">

              <div className="info-item">
                <span>🕒</span>

                <div>
                  <small>Jam Operasional</small>
                  <p>{destination.hours}</p>
                </div>
              </div>

              <div className="info-item">
                <span>🎟️</span>

                <div>
                  <small>Harga Tiket Masuk</small>
                  <p>{destination.ticketPrice}</p>
                </div>
              </div>

            </div>

            {/* FASILITAS WISATA */}
            <h3 className="detail-subtitle">Fasilitas Wisata</h3>
            <div className="facility-list">
                {destination.facilities.map((facility, index) => (
                    <span key={index} className="facility-item">✓ {facility}</span>))}
            </div>

            {/* TOMBOL AKSI */}
            <div className="detail-actions">

              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(destination.name + ', Palembang')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="maps-button"
              >
                Lihat Lokasi di Maps →
              </a>

              <button onClick={() => navigate(-1)}>
                ← Kembali
              </button>

            </div>

          </div>
        </div>

      </main>
    </>
  )
}

export default DetailDestination
