import { Link } from 'react-router-dom';
import { FaBed, FaBath, FaRulerCombined, FaMapMarkerAlt } from 'react-icons/fa';
import styles from './PropertyCard.module.css';

const PropertyCard = ({ property }) => {
  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
    }).format(price);
  };

  return (
    <Link to={`/property/${property.id}`} className={styles.card}>
      <div className={styles.imageWrapper}>
        <img src={property.images[0]} alt={property.title} className={styles.image} />
        <div className={styles.badge}>{property.type}</div>
      </div>
      <div className={styles.content}>
        <div className={styles.location}>
          <FaMapMarkerAlt className={styles.locationIcon} />
          <span>{property.location}</span>
        </div>
        <h3 className={styles.title}>{property.title}</h3>
        <div className={styles.price}>{formatPrice(property.price)}</div>
        <div className={styles.features}>
          <div className={styles.feature}>
            <FaBed className={styles.featureIcon} />
            <span>{property.bedrooms} Beds</span>
          </div>
          <div className={styles.feature}>
            <FaBath className={styles.featureIcon} />
            <span>{property.bathrooms} Baths</span>
          </div>
          <div className={styles.feature}>
            <FaRulerCombined className={styles.featureIcon} />
            <span>{property.area} sqft</span>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default PropertyCard;
