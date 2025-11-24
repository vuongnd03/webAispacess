import React from "react";
import { Link } from "react-router-dom";
import img1 from "../../../assets/images/anhhotlineai.png";
import img2 from "../../../assets/images/callbotai.jpg";
import img3 from "../../../assets/images/aispaceqc.jpg";
import img4 from "../../../assets/images/Datalabeling.jpg";
import styles from "../../../styles/body/Section1.module.css";
import ScrollReveal from "../../common/ScrollReveal";

export default function Section1() {
  const items = [
    {
      img: img1,
      title: "Hotline AI",
      desc :"Tổng Đài AI Tư Động",
      path: "/aicallbot",
    },
    {
      img: img2,
      title: "Call QC",
      desc :"Chấm Điểm Cuộc Gọi",
      path: "/omicxai",
    },
    {
      img: img3,
      title: "Chatbot AI",
      desc :"Trợ lý AI chăm sóc khách hàng 24/7",
      path: "/analystqc",
    },
    {
      img: img4,
      title: "Data Labeling",
      desc :"Gán nhãn dữ liệu",
      path: "/datalabeling",
    },
  ];

  return (
    <section className={styles.section}>
      <ScrollReveal effect="slide-up" delay={0} duration={1000}>
        <h2 className={styles.title}>GIẢI PHÁP CÔNG NGHỆ AI</h2>
      </ScrollReveal>

      <div className={styles.cardContainer}>
        {items.map((item, index) => (
          <ScrollReveal
            key={index}
            effect="combined"
            delay={index * 150}
            duration={1000}
            distance={40}
            parallax={true}
          >
            <div className={styles.cardItem}>
              <Link to={item.path} className={styles.cardLink}>
                <div className={styles.cardWrapper}>
                  <div className={styles.imageWrapper}>
                    <img
                      src={item.img}
                      alt={item.title}
                      className={styles.image}
                    />
                  </div>
                  <p className={styles.cardTitle}>{item.title}</p>
                  <p className={styles.cardDesc}>{item.desc}</p>
                </div>
              </Link>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}
