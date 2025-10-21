import { useState } from 'react';
import { FaQuoteLeft, FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import styles from './Testimonials.module.css';

const testimonials = [
  {
    id: 1,
    name: 'Sarah Johnson',
    role: 'Homeowner',
    image: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=400',
    text: 'LuxeEstate made finding my dream home effortless. Their team was professional, responsive, and truly understood what I was looking for. I could not be happier with my new home!'
  },
  {
    id: 2,
    name: 'Michael Chen',
    role: 'Real Estate Investor',
    image: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=400',
    text: 'Working with LuxeEstate has been a game-changer for my investment portfolio. Their market knowledge and attention to detail are unmatched. Highly recommended for serious investors.'
  },
  {
    id: 3,
    name: 'Emily Rodriguez',
    role: 'First-time Buyer',
    image: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=400',
    text: 'As a first-time buyer, I was nervous about the process. LuxeEstate guided me through every step with patience and expertise. They truly care about their clients!'
  }
];

const Testimonials = () => {
  const [current, setCurrent] = useState(0);

  const next = () => {
    setCurrent((current + 1) % testimonials.length);
  };

  const prev = () => {
    setCurrent((current - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section className={styles.testimonials}>
      <div className={styles.container}>
        <h2 className={styles.heading}>What Our Clients Say</h2>
        <p className={styles.subheading}>Trusted by thousands of satisfied homeowners</p>

        <div className={styles.testimonialWrapper}>
          <button className={styles.navButton} onClick={prev} aria-label="Previous testimonial">
            <FaChevronLeft />
          </button>

          <div className={styles.testimonial}>
            <FaQuoteLeft className={styles.quoteIcon} />
            <p className={styles.text}>{testimonials[current].text}</p>
            <div className={styles.author}>
              <img
                src={testimonials[current].image}
                alt={testimonials[current].name}
                className={styles.avatar}
              />
              <div>
                <h4 className={styles.name}>{testimonials[current].name}</h4>
                <p className={styles.role}>{testimonials[current].role}</p>
              </div>
            </div>
          </div>

          <button className={styles.navButton} onClick={next} aria-label="Next testimonial">
            <FaChevronRight />
          </button>
        </div>

        <div className={styles.dots}>
          {testimonials.map((_, index) => (
            <button
              key={index}
              className={`${styles.dot} ${index === current ? styles.activeDot : ''}`}
              onClick={() => setCurrent(index)}
              aria-label={`Go to testimonial ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
