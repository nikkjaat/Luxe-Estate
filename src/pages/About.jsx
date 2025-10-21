import { FaAward, FaHome, FaUsers, FaChartLine } from 'react-icons/fa';
import Hero from '../components/Hero/Hero';
import styles from './About.module.css';

const About = () => {
  const stats = [
    { icon: <FaHome />, value: '2,500+', label: 'Properties Sold' },
    { icon: <FaUsers />, value: '5,000+', label: 'Happy Clients' },
    { icon: <FaAward />, value: '15+', label: 'Years Experience' },
    { icon: <FaChartLine />, value: '98%', label: 'Success Rate' }
  ];

  const team = [
    {
      name: 'David Martinez',
      role: 'CEO & Founder',
      image: 'https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      name: 'Jennifer Lee',
      role: 'Head of Sales',
      image: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      name: 'Robert Thompson',
      role: 'Senior Agent',
      image: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      name: 'Maria Garcia',
      role: 'Property Consultant',
      image: 'https://images.pexels.com/photos/1181424/pexels-photo-1181424.jpeg?auto=compress&cs=tinysrgb&w=400'
    }
  ];

  return (
    <div className={styles.about}>
      <Hero
        title="About LuxeEstate"
        subtitle="Your trusted partner in finding the perfect home"
        backgroundImage="https://images.pexels.com/photos/280222/pexels-photo-280222.jpeg?auto=compress&cs=tinysrgb&w=1600"
      />

      <section className={styles.statsSection}>
        <div className={styles.container}>
          <div className={styles.statsGrid}>
            {stats.map((stat, index) => (
              <div key={index} className={styles.statCard}>
                <div className={styles.statIcon}>{stat.icon}</div>
                <div className={styles.statValue}>{stat.value}</div>
                <div className={styles.statLabel}>{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.storySection}>
        <div className={styles.container}>
          <div className={styles.storyContent}>
            <div className={styles.storyText}>
              <h2 className={styles.sectionTitle}>Our Story</h2>
              <p className={styles.paragraph}>
                Founded in 2008, LuxeEstate has been at the forefront of luxury real estate,
                connecting discerning clients with their dream properties. Our journey began
                with a simple mission: to revolutionize the real estate experience through
                exceptional service and unwavering integrity.
              </p>
              <p className={styles.paragraph}>
                Over the years, we have built a reputation for excellence, handling some of
                the most prestigious properties in the market. Our team of experienced
                professionals brings deep market knowledge, innovative marketing strategies,
                and a commitment to exceeding client expectations.
              </p>
              <p className={styles.paragraph}>
                Today, LuxeEstate stands as a trusted name in real estate, serving thousands
                of satisfied clients and managing a diverse portfolio of exceptional properties.
                We continue to evolve and adapt, embracing new technologies while maintaining
                the personal touch that sets us apart.
              </p>
            </div>
            <div className={styles.storyImage}>
              <img
                src="https://images.pexels.com/photos/1643383/pexels-photo-1643383.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Modern office building"
              />
            </div>
          </div>
        </div>
      </section>

      <section className={styles.missionSection}>
        <div className={styles.container}>
          <h2 className={styles.sectionTitle}>Our Mission & Values</h2>
          <div className={styles.valuesGrid}>
            <div className={styles.valueCard}>
              <h3>Integrity</h3>
              <p>We operate with transparency and honesty in every transaction, building trust with our clients.</p>
            </div>
            <div className={styles.valueCard}>
              <h3>Excellence</h3>
              <p>We strive for excellence in everything we do, from property selection to customer service.</p>
            </div>
            <div className={styles.valueCard}>
              <h3>Innovation</h3>
              <p>We embrace technology and innovative solutions to enhance the real estate experience.</p>
            </div>
            <div className={styles.valueCard}>
              <h3>Client-Focused</h3>
              <p>Your satisfaction is our priority. We tailor our services to meet your unique needs.</p>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.teamSection}>
        <div className={styles.container}>
          <h2 className={styles.sectionTitle}>Meet Our Team</h2>
          <p className={styles.sectionSubtitle}>
            Experienced professionals dedicated to your success
          </p>
          <div className={styles.teamGrid}>
            {team.map((member, index) => (
              <div key={index} className={styles.teamCard}>
                <div className={styles.teamImage}>
                  <img src={member.image} alt={member.name} />
                </div>
                <h3 className={styles.teamName}>{member.name}</h3>
                <p className={styles.teamRole}>{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
