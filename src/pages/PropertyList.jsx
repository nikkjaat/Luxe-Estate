import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import PropertyCard from '../components/PropertyCard/PropertyCard';
import FilterBar from '../components/FilterBar/FilterBar';
import Hero from '../components/Hero/Hero';
import propertiesData from '../data/properties.json';
import styles from './PropertyList.module.css';

const PropertyList = () => {
  const [searchParams] = useSearchParams();
  const [filteredProperties, setFilteredProperties] = useState(propertiesData);
  const [filters, setFilters] = useState({
    type: searchParams.get('type') || '',
    location: searchParams.get('location') || '',
    minPrice: searchParams.get('minPrice') || '',
    maxPrice: searchParams.get('maxPrice') || '',
    bedrooms: '',
    bathrooms: ''
  });
  const [currentPage, setCurrentPage] = useState(1);
  const propertiesPerPage = 9;

  useEffect(() => {
    applyFilters();
  }, [filters]);

  const applyFilters = () => {
    let filtered = [...propertiesData];

    if (filters.type) {
      filtered = filtered.filter(p => p.type === filters.type);
    }

    if (filters.location) {
      filtered = filtered.filter(p =>
        p.location.toLowerCase().includes(filters.location.toLowerCase())
      );
    }

    if (filters.minPrice) {
      filtered = filtered.filter(p => p.price >= Number(filters.minPrice));
    }

    if (filters.maxPrice) {
      filtered = filtered.filter(p => p.price <= Number(filters.maxPrice));
    }

    if (filters.bedrooms) {
      filtered = filtered.filter(p => p.bedrooms >= Number(filters.bedrooms));
    }

    if (filters.bathrooms) {
      filtered = filtered.filter(p => p.bathrooms >= Number(filters.bathrooms));
    }

    setFilteredProperties(filtered);
    setCurrentPage(1);
  };

  const handleFilterChange = (e) => {
    setFilters({
      ...filters,
      [e.target.name]: e.target.value
    });
  };

  const handleSort = (e) => {
    const sortValue = e.target.value;
    let sorted = [...filteredProperties];

    if (sortValue === 'price-low') {
      sorted.sort((a, b) => a.price - b.price);
    } else if (sortValue === 'price-high') {
      sorted.sort((a, b) => b.price - a.price);
    } else {
      sorted.sort((a, b) => b.id - a.id);
    }

    setFilteredProperties(sorted);
  };

  const indexOfLastProperty = currentPage * propertiesPerPage;
  const indexOfFirstProperty = indexOfLastProperty - propertiesPerPage;
  const currentProperties = filteredProperties.slice(indexOfFirstProperty, indexOfLastProperty);
  const totalPages = Math.ceil(filteredProperties.length / propertiesPerPage);

  return (
    <div className={styles.propertyList}>
      <Hero
        title="Explore Our Properties"
        subtitle="Find your perfect home from our curated collection"
        backgroundImage="https://images.pexels.com/photos/259588/pexels-photo-259588.jpeg?auto=compress&cs=tinysrgb&w=1600"
      />

      <div className={styles.container}>
        <div className={styles.layout}>
          <aside className={styles.sidebar}>
            <FilterBar
              filters={filters}
              onFilterChange={handleFilterChange}
              onSort={handleSort}
            />
          </aside>

          <main className={styles.main}>
            <div className={styles.resultsHeader}>
              <h2 className={styles.resultsCount}>
                {filteredProperties.length} {filteredProperties.length === 1 ? 'Property' : 'Properties'} Found
              </h2>
            </div>

            {currentProperties.length > 0 ? (
              <>
                <div className={styles.grid}>
                  {currentProperties.map(property => (
                    <PropertyCard key={property.id} property={property} />
                  ))}
                </div>

                {totalPages > 1 && (
                  <div className={styles.pagination}>
                    <button
                      className={styles.pageButton}
                      onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                      disabled={currentPage === 1}
                    >
                      Previous
                    </button>

                    <div className={styles.pageNumbers}>
                      {[...Array(totalPages)].map((_, index) => (
                        <button
                          key={index}
                          className={`${styles.pageNumber} ${currentPage === index + 1 ? styles.active : ''}`}
                          onClick={() => setCurrentPage(index + 1)}
                        >
                          {index + 1}
                        </button>
                      ))}
                    </div>

                    <button
                      className={styles.pageButton}
                      onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                      disabled={currentPage === totalPages}
                    >
                      Next
                    </button>
                  </div>
                )}
              </>
            ) : (
              <div className={styles.noResults}>
                <h3>No properties found</h3>
                <p>Try adjusting your filters to see more results</p>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
};

export default PropertyList;
