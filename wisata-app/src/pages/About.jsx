import '../App.css'
import Navbar from '../components/Navbar'

function About() {
  return (
    <>
      <Navbar />

      <main className="about-page">
        {/* Hero */}
        <section className="about-hero">
          <p className="section-label">ABOUT EXPLOREPALEMBANG</p>

          <h1>
            Mengenal Palembang,
            <span> Menjelajahi Keindahannya.</span>
          </h1>

          <p>
            Temukan beragam destinasi menarik, kekayaan budaya,
            dan pesona Kota Palembang bersama ExplorePalembang.
          </p>
        </section>

        {/* Tentang Kami */}
        <section className="about-content">
          <p className="section-label">TENTANG KAMI</p>
          <h2>Kenali Lebih Dekat Kota Palembang</h2>

          <p>
            ExplorePalembang merupakan platform informasi wisata
            yang hadir untuk membantu pengunjung menemukan berbagai
            destinasi menarik di Kota Palembang. Melalui platform ini,
            kami ingin memperkenalkan keindahan wisata, sejarah,
            dan budaya Palembang agar semakin mudah dikenal dan
            dijelajahi oleh masyarakat maupun wisatawan.
          </p>
        </section>

        {/* Pesona Palembang */}
        <section className="about-highlights">
          <p className="section-label">PESONA PALEMBANG</p>
          <h2>Lebih dari Sekadar Kota</h2>

          <div className="highlight-grid">
            <div className="highlight-card">
              <span>🏛️</span>
              <h3>Kaya Sejarah</h3>
              <p>
                Menyimpan berbagai peninggalan sejarah dan
                tempat bersejarah yang menjadi bagian dari
                identitas Kota Palembang.
              </p>
            </div>

            <div className="highlight-card">
              <span>🎭</span>
              <h3>Budaya yang Beragam</h3>
              <p>
                Memiliki tradisi, kuliner, dan budaya khas
                yang menjadi daya tarik tersendiri bagi
                para pengunjung.
              </p>
            </div>

            <div className="highlight-card">
              <span>🌿</span>
              <h3>Wisata Menarik</h3>
              <p>
                Menawarkan beragam pilihan destinasi,
                mulai dari wisata alam, religi, hingga
                ikon kota yang terkenal.
              </p>
            </div>
          </div>
        </section>

        {/* Tujuan Kami */}
        <section className="about-purpose">
          <p className="section-label">TUJUAN KAMI</p>
          <h2>Temukan Destinasi, Ciptakan Pengalaman</h2>

          <p>
            Kami berharap ExplorePalembang dapat menjadi
            sumber informasi yang memudahkan siapa saja
            dalam mengenal dan menemukan tempat wisata
            menarik di Kota Palembang.
          </p>
        </section>
      </main>
    </>
  )
}

export default About
