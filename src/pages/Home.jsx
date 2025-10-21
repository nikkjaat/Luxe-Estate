import { Link } from 'react-router-dom';
import { FaCheckCircle, FaUsers, FaAward, FaHeadset } from 'react-icons/fa';
import Hero from '../components/Hero/Hero';
import SearchBar from '../components/SearchBar/SearchBar';
import PropertyCard from '../components/PropertyCard/PropertyCard';
import Testimonials from '../components/Testimonials/Testimonials';
import Button from '../components/Button/Button';
import propertiesData from '../data/properties.json';
import styles from './Home.module.css';

const Home = () => {
  const featuredProperties = propertiesData.filter(p => p.featured);

  const features = [
    {
      icon: <FaCheckCircle />,
      title: 'Verified Listings',
      description: 'All properties are verified and inspected by our expert team'
    },
    {
      icon: <FaUsers />,
      title: 'Expert Agents',
      description: 'Work with experienced professionals who know the market'
    },
    {
      icon: <FaAward />,
      title: 'Best Prices',
      description: 'Competitive pricing and the best deals in the market'
    },
    {
      icon: <FaHeadset />,
      title: '24/7 Support',
      description: 'Round-the-clock customer support for all your needs'
    }
  ];

  return (
    <div className={styles.home}>
      <Hero
        title="Find Your Dream Home"
        subtitle="Discover the perfect property from our extensive collection of luxury homes and apartments"
        backgroundImage="https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=1600"
      />

      <div className={styles.searchSection}>
        <SearchBar />
      </div>

      <section className={styles.featuresSection}>
        <div className={styles.container}>
          <h2 className={styles.sectionTitle}>Why Choose Us</h2>
          <div className={styles.featuresGrid}>
            {features.map((feature, index) => (
              <div key={index} className={styles.featureCard}>
                <div className={styles.featureIcon}>{feature.icon}</div>
                <h3 className={styles.featureTitle}>{feature.title}</h3>
                <p className={styles.featureDescription}>{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.propertiesSection}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <div>
              <h2 className={styles.sectionTitle}>Featured Properties</h2>
              <p className={styles.sectionSubtitle}>Hand-picked properties by our expert team</p>
            </div>
            <Link to="/properties">
              <Button variant="secondary">View All</Button>
            </Link>
          </div>
          <div className={styles.propertiesGrid}>
            {featuredProperties.slice(0, 6).map(property => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        </div>
      </section>

      <Testimonials />

      <section className={styles.ctaSection}>
        <div className={styles.ctaContent}>
          <h2 className={styles.ctaTitle}>Ready to Find Your Perfect Home?</h2>
          <p className={styles.ctaSubtitle}>
            Let our expert team help you discover the property of your dreams
          </p>
          <div className={styles.ctaButtons}>
            <Link to="/properties">
              <Button>Browse Properties</Button>
            </Link>
            <Link to="/contact">
              <Button variant="secondary">Contact Us</Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
