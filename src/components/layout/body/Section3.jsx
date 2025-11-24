import React from "react";
import logo1 from "../../../assets/logo/logo11.png";
import logo2 from "../../../assets/logo/logo22.png";
import logo3 from "../../../assets/logo/logo33.png";
import logo4 from "../../../assets/logo/logo44.png";
import logo5 from "../../../assets/logo/ctluatpd.png";
import logo6 from "../../../assets/logo/logo77.png";
import logo8 from "../../../assets/logo/logo88.png";
import logo9 from "../../../assets/logo/sokhcnhp.jpg";
import styles from "../../../styles/body/Section3.module.css";
import ScrollReveal from "../../common/ScrollReveal";

export default function Section3() {
  const logos = [logo1, logo2, logo3, logo4, logo5, logo6, logo8, logo9];

  return (
    <section className={styles.section3}>
      {/* --- Tiêu đề --- */}
      <ScrollReveal effect="slide-up" delay={0} duration={1000}>
        <div className={styles.title}>
          <h1>KHÁCH HÀNG - ĐỐI TÁC</h1>
        </div>
      </ScrollReveal>

      {/* --- Logo chạy ngang --- */}
      <ScrollReveal effect="fade" delay={300} duration={1200}>
        <div className={styles.logoContainer} aria-label="Đối tác AI SPACE">
          <div className={styles.logoTrack}>
            {logos.map((logo, index) => (
              <img
                key={index}
                src={logo}
                alt={`Đối tác ${index + 1}`}
                loading="lazy"
                className={styles.logo}
              />
            ))}
            {/* Lặp lại để tạo hiệu ứng chạy liên tục */}
            {logos.map((logo, index) => (
              <img
                key={`dup-${index}`}
                src={logo}
                alt={`Đối tác lặp ${index + 1}`}
                loading="lazy"
                className={`${styles.logo} ${styles.duplicate}`}
              />
            ))}
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
