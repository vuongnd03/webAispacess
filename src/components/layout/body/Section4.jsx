import React from "react";
import Slider from "react-slick";
import { Box, Typography, Card, CardMedia, CardContent } from "@mui/material";
import styles from "../../../styles/body/Section4.module.css";
import ScrollReveal from "../../common/ScrollReveal";

import img1 from "../../../assets/images/ldaispace.jpg";
import img2 from "../../../assets/images/imagespace1.jpg";
import img3 from "../../../assets/images/aispace2.jpg";
import img4 from "../../../assets/images/aispace3.jpg";

export default function Section4() {
  const items = [
    {
      img: img1,
      title: "Hội thảo Chuyển Đổi Số Thành Phố Hải Phòng",
      desc: "Lãnh Đạo Cty AI Space vinh dự được tham dự trong hội thảo Chuyển Đổi Số Thành Phố Hải Phòng"
    },
    {
      img: img2,
      title: "Hội thảo giữa các doanh nghiệp công nghệ số - Hợp tác toàn cầu",
      desc: "Cuối năm 2024, Tổng giám đốc AI SPACE đã vinh dự nhận giải thưởng Doanh nhân trẻ khởi nghiệp xuất sắc 2024 (Top 10)."
    },
    {
      img: img3,
      title: "Trung tâm hội nghị thường niên Thành Phố Hải Phòng",
      desc: "Anh Cao Bá Giang – Founder của Công Ty Cổ Phần Giải Pháp Công Nghệ Thông Tin Quốc Tế (AI SPACE) trả lời phỏng vấn"
    },
    {
      img: img4,
      title: "Hội thảo chuyển đổi số Thành Phố Hải Phòng",
      desc: "Lãnh Đạo Cty AI Space vinh dự được tham dự trong hội thảo Chuyển Đổi Số Thành Phố Hải Phòng"
    }
  ];

  const settings = {
    dots: true,
    infinite: true,
    speed: 800,
    slidesToShow: 4,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3500,
    pauseOnHover: true,
    responsive: [
      { breakpoint: 1024, settings: { slidesToShow: 2 } },
      { breakpoint: 768, settings: { slidesToShow: 1 } },
    ],
  };

  return (
    <Box component="section" className={styles.section}>
      <ScrollReveal effect="zoom" delay={0} duration={1000}>
        <Typography variant="h2" className={styles.title}>
          <h1>TIN TỨC</h1>
        </Typography>
      </ScrollReveal>

      <ScrollReveal effect="fade" delay={300} duration={1200}>
        <Slider {...settings} className={styles.slider}>
          {items.map((item, index) => (
            <Card key={index} className={styles.card} elevation={3}>
              <CardMedia
                component="img"
                image={item.img}
                alt={item.title}
                className={styles.imageWrapper} 
                loading="lazy"
              />
              <CardContent className={styles.content}>
                <Typography variant="h3">{item.title}</Typography>
                <Typography variant="body2">{item.desc}</Typography>
              </CardContent>
            </Card>
          ))}
        </Slider>
      </ScrollReveal>
    </Box>
  );
}
