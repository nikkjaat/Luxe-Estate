import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaSearch } from 'react-icons/fa';
import Button from '../Button/Button';
import styles from './SearchBar.module.css';

const SearchBar = () => {
  const navigate = useNavigate();
  const [filters, setFilters] = useState({
    location: '',
    type: '',
    minPrice: '',
    maxPrice: ''
  });

  const handleChange = (e) => {
    setFilters({
      ...filters,
      [e.target.name]: e.target.value
    });
  };

  const handleSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    Object.entries(filters).forEach(([key, value]) => {
      if (value) params.append(key, value);
    });
    navigate(`/properties?${params.toString()}`);
  };

  return (
    <form className={styles.searchBar} onSubmit={handleSearch}>
      <div className={styles.inputGroup}>
        <input
          type="text"
          name="location"
          placeholder="Location"
          value={filters.location}
          onChange={handleChange}
          className={styles.input}
        />
      </div>

      <div className={styles.inputGroup}>
        <select
          name="type"
          value={filters.type}
          onChange={handleChange}
          className={styles.select}
        >
          <option value="">Property Type</option>
          <option value="House">House</option>
          <option value="Apartment">Apartment</option>
          <option value="Villa">Villa</option>
          <option value="Condo">Condo</option>
          <option value="Penthouse">Penthouse</option>
          <option value="Loft">Loft</option>
          <option value="Cottage">Cottage</option>
        </select>
      </div>

      <div className={styles.inputGroup}>
        <input
          type="number"
          name="minPrice"
          placeholder="Min Price"
          value={filters.minPrice}
          onChange={handleChange}
          className={styles.input}
        />
      </div>

      <div className={styles.inputGroup}>
        <input
          type="number"
          name="maxPrice"
          placeholder="Max Price"
          value={filters.maxPrice}
          onChange={handleChange}
          className={styles.input}
        />
      </div>

      <Button type="submit">
        <FaSearch />
        Search
      </Button>
    </form>
  );
};

export default SearchBar;
