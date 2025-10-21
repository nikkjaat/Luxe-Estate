import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { FaBed, FaBath, FaRulerCombined, FaMapMarkerAlt, FaCheck } from 'react-icons/fa';
import PropertyGallery from '../components/PropertyGallery/PropertyGallery';
import PropertyCard from '../components/PropertyCard/PropertyCard';
import Button from '../components/Button/Button';
import Input from '../components/Input/Input';
import propertiesData from '../data/properties.json';
import styles from './PropertyDetail.module.css';

const PropertyDetail = () => {
  const { id } = useParams();
  const property = propertiesData.find(p => p.id === Number(id));
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: 'I am interested in this property. Please contact me.'
  });

  if (!property) {
    return (
      <div className={styles.notFound}>
        <h2>Property Not Found</h2>
        <Link to="/properties">
          <Button>Back to Properties</Button>
        </Link>
      </div>
    );
  }

  const relatedProperties = propertiesData
    .filter(p => p.type === property.type && p.id !== property.id)
    .slice(0, 3);

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
    }).format(price);
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Thank you for your interest! An agent will contact you soon.');
    setFormData({ name: '', email: '', phone: '', message: '' });
  };

  return (
    <div className={styles.propertyDetail}>
      <div className={styles.container}>
        <Link to="/properties" className={styles.backLink}>
          ← Back to Properties
        </Link>

        <div className={styles.layout}>
          <div className={styles.mainContent}>
            <PropertyGallery images={property.images} />

            <div className={styles.details}>
              <div className={styles.header}>
                <div>
                  <div className={styles.location}>
                    <FaMapMarkerAlt />
                    <span>{property.location}</span>
                  </div>
                  <h1 className={styles.title}>{property.title}</h1>
                  <div className={styles.price}>{formatPrice(property.price)}</div>
                </div>
                <div className={styles.badge}>{property.type}</div>
              </div>

              <div className={styles.stats}>
                <div className={styles.stat}>
                  <FaBed className={styles.statIcon} />
                  <div>
                    <div className={styles.statValue}>{property.bedrooms}</div>
                    <div className={styles.statLabel}>Bedrooms</div>
                  </div>
                </div>
                <div className={styles.stat}>
                  <FaBath className={styles.statIcon} />
                  <div>
                    <div className={styles.statValue}>{property.bathrooms}</div>
                    <div className={styles.statLabel}>Bathrooms</div>
                  </div>
                </div>
                <div className={styles.stat}>
                  <FaRulerCombined className={styles.statIcon} />
                  <div>
                    <div className={styles.statValue}>{property.area}</div>
                    <div className={styles.statLabel}>Square Feet</div>
                  </div>
                </div>
              </div>

              <div className={styles.section}>
                <h2 className={styles.sectionTitle}>Description</h2>
                <p className={styles.description}>{property.description}</p>
              </div>

              <div className={styles.section}>
                <h2 className={styles.sectionTitle}>Features</h2>
                <div className={styles.features}>
                  {property.features.map((feature, index) => (
                    <div key={index} className={styles.feature}>
                      <FaCheck className={styles.checkIcon} />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className={styles.section}>
                <h2 className={styles.sectionTitle}>Location</h2>
                <div className={styles.map}>
                  <iframe
                    title="Property Location"
                    width="100%"
                    height="400"
                    frameBorder="0"
                    style={{ border: 0, borderRadius: '12px' }}
                    src={`https://www.openstreetmap.org/export/embed.html?bbox=${property.coordinates.lng - 0.01},${property.coordinates.lat - 0.01},${property.coordinates.lng + 0.01},${property.coordinates.lat + 0.01}&layer=mapnik&marker=${property.coordinates.lat},${property.coordinates.lng}`}
                    allowFullScreen
                  ></iframe>
                </div>
              </div>
            </div>
          </div>

          <aside className={styles.sidebar}>
            <div className={styles.contactForm}>
              <h3 className={styles.formTitle}>Contact Agent</h3>
              <form onSubmit={handleSubmit}>
                <Input
                  label="Name"
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
                <Input
                  label="Email"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
                <Input
                  label="Phone"
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                />
                <div className={styles.textareaGroup}>
                  <label className={styles.label}>Message</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows="4"
                    className={styles.textarea}
                    required
                  />
                </div>
                <Button type="submit" className={styles.submitButton}>
                  Send Message
                </Button>
              </form>
            </div>
          </aside>
        </div>

        {relatedProperties.length > 0 && (
          <div className={styles.relatedSection}>
            <h2 className={styles.relatedTitle}>Similar Properties</h2>
            <div className={styles.relatedGrid}>
              {relatedProperties.map(prop => (
                <PropertyCard key={prop.id} property={prop} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PropertyDetail;
