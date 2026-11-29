
function SearchBox({
  searchTerm,
  onSearchChange,
  selectedCategory,
  onCategoryChange
}) {
  const categories = [
    'Semua',
    'Ikon Kota',
    'Wisata Sejarah',
    'Wisata Religi',
    'Wisata Alam'
  ]

  return (
    <section className="search-section">
      <div>
        <h2>Mau ke mana hari ini?</h2>
        <p>Temukan destinasi wisata favoritmu di Palembang.</p>
      </div>

      <div className="search-box">
        <input
          type="text"
          placeholder="Cari tempat wisata..."
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
        />

        <button type="button">
          Cari Wisata
        </button>
      </div>

      <div className="category-filter">
        <p>Jelajahi berdasarkan kategori:</p>

        <div className="category-buttons">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              className={
                selectedCategory === category ? 'selected' : ''
              }
              onClick={() => onCategoryChange(category)}
            >
              {category}
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}

export default SearchBox
