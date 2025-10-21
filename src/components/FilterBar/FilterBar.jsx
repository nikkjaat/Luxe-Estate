import { FaFilter } from 'react-icons/fa';
import styles from './FilterBar.module.css';

const FilterBar = ({ filters, onFilterChange, onSort }) => {
  return (
    <div className={styles.filterBar}>
      <div className={styles.header}>
        <FaFilter className={styles.icon} />
        <h3 className={styles.title}>Filters</h3>
      </div>

      <div className={styles.section}>
        <label className={styles.label}>Property Type</label>
        <select
          name="type"
          value={filters.type}
          onChange={onFilterChange}
          className={styles.select}
        >
          <option value="">All Types</option>
          <option value="House">House</option>
          <option value="Apartment">Apartment</option>
          <option value="Villa">Villa</option>
          <option value="Condo">Condo</option>
          <option value="Penthouse">Penthouse</option>
          <option value="Loft">Loft</option>
          <option value="Cottage">Cottage</option>
        </select>
      </div>

      <div className={styles.section}>
        <label className={styles.label}>Location</label>
        <input
          type="text"
          name="location"
          value={filters.location}
          onChange={onFilterChange}
          placeholder="Enter city or state"
          className={styles.input}
        />
      </div>

      <div className={styles.section}>
        <label className={styles.label}>Price Range</label>
        <div className={styles.priceInputs}>
          <input
            type="number"
            name="minPrice"
            value={filters.minPrice}
            onChange={onFilterChange}
            placeholder="Min"
            className={styles.input}
          />
          <span className={styles.separator}>-</span>
          <input
            type="number"
            name="maxPrice"
            value={filters.maxPrice}
            onChange={onFilterChange}
            placeholder="Max"
            className={styles.input}
          />
        </div>
      </div>

      <div className={styles.section}>
        <label className={styles.label}>Bedrooms</label>
        <select
          name="bedrooms"
          value={filters.bedrooms}
          onChange={onFilterChange}
          className={styles.select}
        >
          <option value="">Any</option>
          <option value="1">1+</option>
          <option value="2">2+</option>
          <option value="3">3+</option>
          <option value="4">4+</option>
          <option value="5">5+</option>
        </select>
      </div>

      <div className={styles.section}>
        <label className={styles.label}>Bathrooms</label>
        <select
          name="bathrooms"
          value={filters.bathrooms}
          onChange={onFilterChange}
          className={styles.select}
        >
          <option value="">Any</option>
          <option value="1">1+</option>
          <option value="2">2+</option>
          <option value="3">3+</option>
          <option value="4">4+</option>
        </select>
      </div>

      <div className={styles.section}>
        <label className={styles.label}>Sort By</label>
        <select onChange={onSort} className={styles.select}>
          <option value="newest">Newest First</option>
          <option value="price-low">Price: Low to High</option>
          <option value="price-high">Price: High to Low</option>
        </select>
      </div>
    </div>
  );
};

export default FilterBar;
