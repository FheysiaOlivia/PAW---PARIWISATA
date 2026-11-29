import { Link } from 'react-router-dom'

function DestinationCard({ destination }) {
  return (
    <div className="destination-card">
      <div className="destination-image">
        {destination.image ? (
          <img
            src={destination.image}
            alt={destination.name}
            className="destination-photo"
          />
        ) : (
          <span>{destination.emoji}</span>
        )}
        <small>{destination.category}</small>
      </div>

      <div className="destination-info">
        <h3>{destination.name}</h3>

        <p className="location">
          📍 {destination.location}
        </p>

        <p>{destination.description}</p>

        <Link to={`/detail/${destination.id}`}>
        Lihat Detail →
        </Link>
      </div>
    </div>
  )
}

export default DestinationCard
