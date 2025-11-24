import React, { useState } from "react";
import { Grid, Box, Typography, Button, Accordion, AccordionSummary, AccordionDetails } from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import styles from "../../../styles/pages/RPA/Rpahcc.module.css";  // Import CSS Module

import imagecrm from "../../../assets/images/imagerpahc.png";
import feature1 from "../../../assets/logo/tinhnang1.png";
import feature2 from "../../../assets/logo/tinhnang2.png";
import feature3 from "../../../assets/logo/tinhnang3.png";
import feature4 from "../../../assets/logo/tinhnang4.png";
import feature5 from "../../../assets/logo/tinhnang5.png";
import feature6 from "../../../assets/logo/tinhnang6.png";
import feature7 from "../../../assets/logo/tinhnang7.png";
import feature8 from "../../../assets/logo/tinhnang8.png";
import feature9 from "../../../assets/logo/tinhnang9.png";

const features = [
  { icon: feature1, title: "Tiết kiệm thời gian & nhân lực", text: "Các quy trình hành chính trong cơ quan nhà nước thường lặp đi lặp lại và tốn nhiều thời gian..." },
  { icon: feature2, title: "Giảm sai sót", text: "Con người khi làm việc lặp đi lặp lại dễ mắc lỗi, đặc biệt là nhập liệu hoặc kiểm tra thông tin..." },
  { icon: feature3, title: "Tăng tính minh bạch & theo dõi", text: "Mỗi hành động của robot đều được ghi lại chi tiết..." },
  { icon: feature4, title: "Cải thiện trải nghiệm công dân", text: "Nhờ RPA, các thủ tục hành chính được xử lý nhanh hơn..." },
  { icon: feature5, title: "Tiết kiệm chi phí vận hành", text: "RPA giúp giảm số lượng nhân sự tham gia các công việc thủ công..." },
  { icon: feature6, title: "TỰ ĐỘNG HÓA CÔNG VIỆC", text: "RPA giúp chuẩn hóa và tự động hóa các quy trình hành chính..." },
  { icon: feature7, title: "GIÁM SÁT VÀ QUẢN TRỊ", text: "Theo dõi và đánh giá hiệu quả hoạt động của các quy trình hành chính..." },
  { icon: feature8, title: "TRUY CẬP MỌI LÚC MỌI NƠI", text: "RPA có thể kết hợp với các ứng dụng di động..." },
  { icon: feature9, title: "DỄ DÀNG TÍCH HỢP HỆ THỐNG", text: "RPA dễ dàng tích hợp với các hệ thống hiện có..." }
];

const faqs = [
  { question: "Tôi đang dùng phần mềm cũ, chuyển dữ liệu sang AI SPACE CRM theo dõi tiếp được không?", answer: "Chắc chắn được, doanh nghiệp có thể nhập khẩu lên phần mềm hàng loạt, nhanh chóng qua file Excel, CSV…" },
  { question: "Dữ liệu khách hàng lưu trữ trên AI SPACE CRM có đảm bảo tính bảo mật dữ liệu không?", answer: "MISA AMIS CRM áp dụng tiêu chuẩn An ninh thông tin ISO 27000..." },
  { question: "Khả năng kết nối của AI SPACE CRM như nào?", answer: "Khả năng kết nối API với nhiều hệ thống bao gồm những phần mềm cùng hệ sinh thái..." },
  { question: "Giá AI SPACE CRM bao nhiêu?", answer: "Giải pháp MISA AMIS CRM tính giá theo số lượng user sử dụng..." }
];

function Rpahcc() {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <div>
      {/* Title Section */}
      <Box className={styles.title}>
        <Typography variant="h3" component="h1" gutterBottom>
          Giải pháp RPA cho chính quyền
        </Typography>
        <Typography variant="h5">
          Tiên phong chuyển đổi số
        </Typography>
      </Box>

      {/* Image Section */}
      <Box className={styles.imageContainer}>
        <img src={imagecrm} alt="CRM Illustration" className={styles.imagecrm} />
      </Box>

      {/* Main Features Section */}
      <Box className={styles.featuresSection}>
        <Typography variant="h4" className={styles.mainTitle} gutterBottom>
          Các tính năng ưu việt của công nghệ RPA trong quản lý hành chính công
        </Typography>
        <Grid container spacing={4}>
          {features.map((item, index) => (
            <Grid item xs={12} sm={6} md={4} key={index}>
              <Box className={styles.featureCard}>
                <img src={item.icon} alt={item.title} />
                <Typography variant="h6" className={styles.title}>{item.title}</Typography>
                <Typography variant="body2" className={styles.text} paragraph>{item.text}</Typography>
                <Button variant="contained" color="primary">Xem thêm</Button>
              </Box>
            </Grid>
          ))}
        </Grid>
      </Box>

      {/* FAQ Section */}
      <Box className={styles.faqSection}>
        <Typography variant="h4" gutterBottom>Câu hỏi thường gặp</Typography>
        {faqs.map((item, index) => (
          <Accordion key={index}>
            <AccordionSummary
              expandIcon={<ExpandMoreIcon />}
              aria-controls={`faq-content-${index}`}
              id={`faq-header-${index}`}
            >
              <Typography variant="h6">{item.question}</Typography>
            </AccordionSummary>
            <AccordionDetails>
              <Typography>{item.answer}</Typography>
            </AccordionDetails>
          </Accordion>
        ))}
      </Box>
    </div>
  );
}

export default Rpahcc;
