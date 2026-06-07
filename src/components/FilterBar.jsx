import './FilterBar.css'

function FilterBar({ filters, setFilters }) {
  function handleChange(e) {
    setFilters(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  function handleReset() {
    setFilters({ search: '', brand: '', minPrice: '', maxPrice: '', sort: '' })
  }

  return (
    <div className="filter-bar">
      <input
        className="filter-input"
        name="search"
        placeholder="Search products..."
        value={filters.search}
        onChange={handleChange}
      />
      <select
        className="filter-select"
        name="brand"
        value={filters.brand}
        onChange={handleChange}
      >
        <option value="">All Brands</option>
        <option value="Nike">Nike</option>
        <option value="Adidas">Adidas</option>
        <option value="New Balance">New Balance</option>
        <option value="Converse">Converse</option>
        <option value="Reebok">Reebok</option>
      </select>
      <input
        className="filter-input filter-price"
        name="minPrice"
        type="number"
        placeholder="Min Price"
        value={filters.minPrice}
        onChange={handleChange}
      />
      <input
        className="filter-input filter-price"
        name="maxPrice"
        type="number"
        placeholder="Max Price"
        value={filters.maxPrice}
        onChange={handleChange}
      />
      <select
        className="filter-select"
        name="sort"
        value={filters.sort}
        onChange={handleChange}
      >
        <option value="">Sort By</option>
        <option value="price_asc">Price: Low to High</option>
        <option value="price_desc">Price: High to Low</option>
        <option value="newest">Newest</option>
      </select>
      <button className="filter-reset" onClick={handleReset}>Reset</button>
    </div>
  )
}

export default FilterBar