import React from "react";
import { useNavigate } from "react-router-dom";
import styles from "../../../styles/body/Section2.module.css";
import img1 from "../../../assets/images/RPAHC.png";
import img2 from "../../../assets/images/AILOGISTIC.png";
import img3 from "../../../assets/images/RPAFINAN.png";
import ScrollReveal from "../../common/ScrollReveal";

export default function Section2() {
  const navigate = useNavigate();

  const items = [
    {
      img: img1,
      title: "RPA Hồ Sơ công việc ",
      desc :"Công nghệ RPA tự động xử lý hồ sơ công việc- văn bản",
      path: "/aicallbot",
    },
    {
      img: img2,
      title: "RPA trong nhà máy-sản xuất",
      desc :"Tự động hóa quy trình nghiệp vụ trong lĩnh vực sản xuất",
      path: "/Rpa",
    },
    {
      img: img3,
      title: "RPA tài chính-ngân hàng",
      desc :"Tự động hóa quy trình nghiệp vụ trong lĩnh vực tài chính-ngân hàng",
      path: "/analystqc",
    },
  ];

  const handleCardClick = (path) => {
    navigate(path);
  };

  return (
    <section className={styles.section}>
      <ScrollReveal effect="blur" delay={0} duration={1200}>
        <h2 className={styles.title}>CÔNG NGHỆ TỰ ĐỘNG XỬ LÝ QUY TRÌNH NGHIỆP VỤ RPA</h2>
      </ScrollReveal>

      <div className={styles.grid}>
        {items.map((item, index) => (
          <ScrollReveal
            key={index}
            effect="combined"
            delay={index * 200}
            duration={1000}
            distance={50}
            parallax={true}
          >
            <div
              className={styles.card}
              onClick={() => handleCardClick(item.path)}
            >
              <div className={styles.imageWrapper}>
                <img src={item.img} alt={item.title} className={styles.image} />
              </div>
              <p className={styles.cardTitle}>{item.title}</p>
              <p className={styles.cardDesc}>{item.desc}</p>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}
