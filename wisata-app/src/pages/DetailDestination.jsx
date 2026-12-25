import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { apiRequest } from "../services/api";
import Reviews from "../components/Reviews";
import "../App.css";
import Navbar from "../components/Navbar";
import { Sun, Clock, Ticket, MapPin } from "lucide-react";

const destinations = [
  {
    id: 1,
    name: "Jembatan Ampera",
    category: "Ikon Kota",
    location: "Seberang Ulu, Palembang",
    emoji: "🌉",
    image: "/images/Ampera.jpg",
    hours: "24 jam",
    ticketPrice: "Gratis",
    bestTime: "Sore hingga malam hari",
    facilities: ["Area parkir", "Tempat makan", "Spot foto"],
    description: "Ikon terkenal Kota Palembang yang menjadi daya tarik wisata.",
  },
  {
    id: 2,
    name: "Pulau Kemaro",
    category: "Wisata Sejarah",
    location: "Sungai Musi, Palembang",
    emoji: "🏯",
    image: "/images/Pulau Kemaro.jpg",
    hours: "Weekday 08.00–16.00, Weekend 08.00–17.00",
    ticketPrice: "Gratis",
    bestTime: "Pagi hingga sore hari",
    facilities: ["Area parkir", "Tempat makan", "Toilet", "Tempat ibadah"],
    description: "Pulau kecil dengan sejarah dan budaya yang menarik.",
  },
  {
    id: 3,
    name: "Benteng Kuto Besak",
    category: "Wisata Sejarah",
    location: "Ilir Barat I, Palembang",
    emoji: "🏛️",
    image: "/images/Benteng Kuto Besak.jpg",
    hours: "Pelataran 24 jam",
    ticketPrice: "Gratis untuk area pelataran",
    bestTime: "Sore hari",
    facilities: ["Area parkir", "Tempat makan", "Spot foto"],
    description: "Bangunan bersejarah yang berada di tepi Sungai Musi.",
  },
  {
    id: 4,
    name: "Masjid Cheng Ho",
    category: "Wisata Religi",
    location: "Jakabaring, Palembang",
    emoji: "🕌",
    image: "/images/Masjid Cheng Ho.jpg",
    hours: "04.00–21.00",
    ticketPrice: "Gratis",
    bestTime: "Pagi atau sore hari",
    facilities: ["Area parkir", "Toilet", "Tempat ibadah", "Area istirahat"],
    description: "Masjid dengan perpaduan arsitektur Tionghoa dan Islam.",
  },
  {
    id: 5,
    name: "Taman Wisata Alam Punti Kayu",
    category: "Wisata Alam",
    location: "Sukarami, Palembang",
    emoji: "🌳",
    image: "/images/Punti Kayu.jpg",
    hours: "Weekday 09.00–16.00, Weekend 09.00–17.00",
    ticketPrice: "Dewasa: Rp15.000 (weekday), Rp25.000 (weekend/libur)",
    bestTime: "Pagi hari",
    facilities: [
      "Area parkir",
      "Toilet",
      "Area bermain",
      "Tempat makan",
      "Spot foto",
    ],
    description:
      "Kawasan wisata alam dengan hutan pinus dan suasana yang asri.",
  },
];

function DetailDestination() {
  const navigate = useNavigate();
  const { id } = useParams();
  const { user } = useAuth();

  const [isWishlisted, setIsWishlisted] = useState(false);
  const [wishlistLoading, setWishlistLoading] = useState(false);
  const [wishlistMessage, setWishlistMessage] = useState("");

  const destination = destinations.find((item) => item.id === Number(id));

  useEffect(() => {
    let isActive = true;

    if (!user || !destination) {
      setIsWishlisted(false);
      return () => {
        isActive = false;
      };
    }

    apiRequest("/wishlist")
      .then((result) => {
        if (isActive) {
          setIsWishlisted(
            (result.data || []).some(
              (item) => item.destinationId === String(destination.id),
            ),
          );
        }
      })
      .catch(() => {
        if (isActive) setIsWishlisted(false);
      });

    return () => {
      isActive = false;
    };
  }, [user, destination]);

  const handleWishlist = async () => {
    if (!user) {
      navigate("/login", { state: { from: `/detail/${id}` } });
      return;
    }

    setWishlistLoading(true);
    setWishlistMessage("");

    try {
      if (isWishlisted) {
        await apiRequest(`/wishlist/${destination.id}`, {
          method: "DELETE",
        });

        setIsWishlisted(false);
        setWishlistMessage("Destinasi dihapus dari wishlist.");
      } else {
        await apiRequest("/wishlist", {
          method: "POST",
          body: {
            destinationId: String(destination.id),
            destination: {
              name: destination.name,
              category: destination.category,
              location: destination.location,
              image: destination.image,
              description: destination.description,
            },
          },
        });

        setIsWishlisted(true);
        setWishlistMessage("Destinasi berhasil disimpan ke wishlist.");
      }
    } catch (error) {
      setWishlistMessage(error.message);
    } finally {
      setWishlistLoading(false);
    }
  };

  if (!destination) {
    return (
      <>
        <Navbar />
        <h2>Destinasi tidak ditemukan.</h2>
        <button onClick={() => navigate("/destinasi")}>
          Kembali ke Destinasi
        </button>
      </>
    );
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

            <span className="detail-image-label">ExplorePalembang</span>
          </div>

          {/* INFORMASI DESTINASI */}
          <div className="detail-body">
            <p className="detail-category">{destination.category}</p>

            <h1>{destination.name}</h1>

            <p className="detail-location">
              <MapPin size={18} />
              Sungai Musi, Palembang
            </p>

            <div className="detail-divider"></div>

            {/* DESKRIPSI */}
            <h3 className="detail-subtitle">Tentang Destinasi</h3>

            <p className="detail-description">
              {destination.description}
            </p>

            {/* INFORMASI KUNJUNGAN */}
            <h3 className="detail-subtitle">Informasi Kunjungan</h3>

            <div className="info-item">
              <span className="info-icon">
                <Sun />
              </span>

              <div>
                <small>Waktu Terbaik Berkunjung</small>
                <p>{destination.bestTime}</p>
              </div>
            </div>

            <div className="detail-extra-info">
              <div className="info-item">
                <span className="info-icon">
                  <Clock />
                </span>

                <div>
                  <small>Jam Operasional</small>
                  <p>{destination.hours}</p>
                </div>
              </div>

              <div className="info-item">
                <span className="info-icon">
                  <Ticket />
                </span>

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
                <span key={index} className="facility-item">
                  ✓ {facility}
                </span>
              ))}
            </div>

            {/* TOMBOL AKSI */}
            <div className="detail-actions">
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(destination.name + ", Palembang")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="maps-button"
              >
                Lihat Lokasi di Maps →
              </a>

              <button onClick={() => navigate(-1)}>
                ← Kembali
              </button>

              <button
                type="button"
                className={`wishlist-detail-button ${isWishlisted ? "saved" : ""}`}
                onClick={handleWishlist}
                disabled={wishlistLoading}
              >
                {wishlistLoading
                  ? "Menyimpan..."
                  : isWishlisted
                    ? "♥ Tersimpan"
                    : "♡ Simpan Wishlist"}
              </button>
            </div>
          </div>
        </div>

        {wishlistMessage && (
          <p className="wishlist-detail-message">{wishlistMessage}</p>
        )}
      </main>

      {/* REVIEW DESTINASI */}
      <Reviews destination={destination} />
    </>
  );
}

export default DetailDestination;
