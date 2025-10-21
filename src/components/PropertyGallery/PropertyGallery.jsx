import { useState } from 'react';
import { FaChevronLeft, FaChevronRight, FaTimes } from 'react-icons/fa';
import styles from './PropertyGallery.module.css';

const PropertyGallery = ({ images }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFullScreen, setIsFullScreen] = useState(false);

  const nextImage = () => {
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };

  const prevImage = () => {
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    <>
      <div className={styles.gallery}>
        <div className={styles.mainImage} onClick={() => setIsFullScreen(true)}>
          <img src={images[currentIndex]} alt={`Property ${currentIndex + 1}`} />
          <button className={styles.navButton} onClick={(e) => { e.stopPropagation(); prevImage(); }}>
            <FaChevronLeft />
          </button>
          <button className={`${styles.navButton} ${styles.next}`} onClick={(e) => { e.stopPropagation(); nextImage(); }}>
            <FaChevronRight />
          </button>
          <div className={styles.counter}>
            {currentIndex + 1} / {images.length}
          </div>
        </div>

        <div className={styles.thumbnails}>
          {images.map((image, index) => (
            <div
              key={index}
              className={`${styles.thumbnail} ${index === currentIndex ? styles.active : ''}`}
              onClick={() => setCurrentIndex(index)}
            >
              <img src={image} alt={`Thumbnail ${index + 1}`} />
            </div>
          ))}
        </div>
      </div>

      {isFullScreen && (
        <div className={styles.fullScreen} onClick={() => setIsFullScreen(false)}>
          <button className={styles.closeButton} onClick={() => setIsFullScreen(false)}>
            <FaTimes />
          </button>
          <img src={images[currentIndex]} alt={`Property ${currentIndex + 1}`} />
          <button className={styles.fullScreenNav} onClick={(e) => { e.stopPropagation(); prevImage(); }}>
            <FaChevronLeft />
          </button>
          <button className={`${styles.fullScreenNav} ${styles.next}`} onClick={(e) => { e.stopPropagation(); nextImage(); }}>
            <FaChevronRight />
          </button>
        </div>
      )}
    </>
  );
};

export default PropertyGallery;
