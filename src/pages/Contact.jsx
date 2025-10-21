import { useState } from 'react';
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaClock } from 'react-icons/fa';
import Hero from '../components/Hero/Hero';
import Button from '../components/Button/Button';
import Input from '../components/Input/Input';
import styles from './Contact.module.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Thank you for reaching out! We will get back to you shortly.');
    setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
  };

  const contactInfo = [
    {
      icon: <FaPhone />,
      title: 'Phone',
      detail: '+1 (555) 123-4567',
      link: 'tel:+15551234567'
    },
    {
      icon: <FaEnvelope />,
      title: 'Email',
      detail: 'info@luxeestate.com',
      link: 'mailto:info@luxeestate.com'
    },
    {
      icon: <FaMapMarkerAlt />,
      title: 'Address',
      detail: '123 Luxury Avenue, New York, NY 10001',
      link: null
    },
    {
      icon: <FaClock />,
      title: 'Business Hours',
      detail: 'Mon - Fri: 9:00 AM - 6:00 PM',
      link: null
    }
  ];

  return (
    <div className={styles.contact}>
      <Hero
        title="Get In Touch"
        subtitle="We'd love to hear from you. Our team is ready to help."
        backgroundImage="https://images.pexels.com/photos/1643383/pexels-photo-1643383.jpeg?auto=compress&cs=tinysrgb&w=1600"
      />

      <section className={styles.contactSection}>
        <div className={styles.container}>
          <div className={styles.layout}>
            <div className={styles.formSection}>
              <h2 className={styles.formTitle}>Send Us a Message</h2>
              <p className={styles.formSubtitle}>
                Fill out the form below and we'll get back to you as soon as possible.
              </p>

              <form onSubmit={handleSubmit} className={styles.form}>
                <div className={styles.formRow}>
                  <Input
                    label="Name"
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    required
                  />
                  <Input
                    label="Email"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="your@email.com"
                    required
                  />
                </div>

                <div className={styles.formRow}>
                  <Input
                    label="Phone"
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+1 (555) 000-0000"
                    required
                  />
                  <Input
                    label="Subject"
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="How can we help?"
                    required
                  />
                </div>

                <div className={styles.textareaGroup}>
                  <label className={styles.label}>Message</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us more about your inquiry..."
                    rows="6"
                    className={styles.textarea}
                    required
                  />
                </div>

                <Button type="submit" className={styles.submitButton}>
                  Send Message
                </Button>
              </form>
            </div>

            <div className={styles.infoSection}>
              <h2 className={styles.infoTitle}>Contact Information</h2>
              <p className={styles.infoSubtitle}>
                Reach out through any of these channels and we'll respond promptly.
              </p>

              <div className={styles.infoCards}>
                {contactInfo.map((info, index) => (
                  <div key={index} className={styles.infoCard}>
                    <div className={styles.infoIcon}>{info.icon}</div>
                    <div className={styles.infoContent}>
                      <h3 className={styles.infoCardTitle}>{info.title}</h3>
                      {info.link ? (
                        <a href={info.link} className={styles.infoLink}>
                          {info.detail}
                        </a>
                      ) : (
                        <p className={styles.infoDetail}>{info.detail}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <div className={styles.mapSection}>
                <h3 className={styles.mapTitle}>Find Us</h3>
                <div className={styles.map}>
                  <iframe
                    title="Office Location"
                    width="100%"
                    height="300"
                    frameBorder="0"
                    style={{ border: 0, borderRadius: '12px' }}
                    src="https://www.openstreetmap.org/export/embed.html?bbox=-74.0080,40.7110,-74.0040,40.7150&layer=mapnik&marker=40.7128,-74.0060"
                    allowFullScreen
                  ></iframe>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
