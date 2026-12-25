
import { useState } from 'react'
import './CulinaryCarousel.css'

const foods = [
  {
    id: 1,
    name: 'Pempek',
    image: '/images/kuliner/Pempek.png',
    description: 'Olahan ikan khas Palembang yang disajikan dengan cuko.'
  },
  {
    id: 2,
    name: 'Tekwan',
    image: '/images/kuliner/Tekwan.png',
    description: 'Hidangan bola ikan dengan kuah kaldu yang gurih.'
  },
  {
    id: 3,
    name: 'Model',
    image: '/images/kuliner/Model.png',
    description: 'Olahan ikan berisi tahu dengan kuah kaldu hangat.'
  },
  {
    id: 4,
    name: 'Laksan',
    image: '/images/kuliner/Laksan.png',
    description: 'Olahan pempek yang disajikan dengan kuah santan.'
  },
  {
    id: 5,
    name: 'Celimpungan',
    image: '/images/kuliner/Celimpungan.png',
    description: 'Bola ikan dengan kuah santan berbumbu khas Palembang.'
  }
]

function CulinaryCarousel() {
  const [currentPage, setCurrentPage] = useState(0)

  const visibleFoods = foods.slice(
    currentPage === 0 ? 0 : 3,
    currentPage === 0 ? 3 : 5
  )

  return (
    <section className="culinary-section">
      <div className="culinary-container">
        <div className="culinary-heading">
          <h2>Kuliner Khas Palembang</h2>
          <p className="culinary-description">
            Jelajahi cita rasa autentik yang menjadi bagian dari kekayaan budaya Kota Palembang.
          </p>
        </div>

        <div className="culinary-slider">
          <button
            className="culinary-arrow"
            onClick={() => setCurrentPage(0)}
            disabled={currentPage === 0}
            aria-label="Kuliner sebelumnya"
          >
            ❮
          </button>

          <div className={`culinary-grid ${currentPage === 1 ? 'two-cards' : ''}`}>
            {visibleFoods.map((food) => (
              <article className="culinary-card" key={food.id}>
                <div className="culinary-image">
                  <img src={food.image} alt={food.name} />
                </div>

                <div className="culinary-card-content">
                  <h3>{food.name}</h3>
                  <p>{food.description}</p>
                </div>
              </article>
            ))}
          </div>

          <button
            className="culinary-arrow"
            onClick={() => setCurrentPage(1)}
            disabled={currentPage === 1}
            aria-label="Kuliner berikutnya"
          >
            ❯
          </button>
        </div>
      </div>
    </section>
  )
}

export default CulinaryCarousel
