import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import styles from '../../../styles/Header/Banner.module.css';

import banner1 from '../../../assets/images/RPAbanner.png';
import banner2 from '../../../assets/images/bannervoiceai.png';
import banner3 from '../../../assets/images/imagebanner1.png';

export default function Banner() {
  const images = [banner1, banner2, banner3];

  return (
    <section className={styles.bannerSection}>
      <Swiper
        modules={[Autoplay, Pagination]}
        spaceBetween={0}
        slidesPerView={1}
        loop={true}
        autoplay={{ delay: 4000, disableOnInteraction: false }}
        pagination={{ clickable: true }}
      >
        {images.map((img, index) => (
          <SwiperSlide key={index} className={styles.swiperSlide}>
            <img src={img} alt={`banner ${index}`} className={styles.bannerImage} />
          </SwiperSlide>
        ))}
      </Swiper>

    </section>
  );
}
