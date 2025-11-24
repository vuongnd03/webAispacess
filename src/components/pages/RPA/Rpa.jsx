import React from "react";
import { Grid, Box, Typography, Button, Accordion, AccordionSummary, AccordionDetails } from "@mui/material";
import { CheckCircle2 } from "lucide-react";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import styles from "../../../styles/pages/RPA/Rpa.module.css"; // Import CSS Module

import imgRpa from "../../../assets/images/RPA4.png";
import RPAvideo from "../../../assets/video/RPAvideo.mp4";
import RPAvideo2 from "../../../assets/video/RPAvideo2.mp4";
import RPAvideo3 from "../../../assets/video/videorpasx.mp4";

const industryData = [
  { id: 'RPA1', industry: 'RPA trong logistics và chuỗi cung ứng', description: 'Tự động hóa các quy trình như quản lý đơn hàng, theo dõi vận chuyển và quản lý kho hàng để tăng hiệu quả và giảm sai sót.', color: '#e0f2fe', textColor: '#0284c7' },
  { id: 'RPA2', industry: 'RPA trong tài chính và kế toán', description: 'Tự động hóa các tác vụ như xử lý hóa đơn, đối chiếu tài khoản và báo cáo tài chính để giảm thời gian và tăng độ chính xác.', color: '#e0f8e9', textColor: '#16a34a' },
  { id: 'RPA3', industry: 'RPA trong quản lý sản xuất', description: 'Tự động hóa các quy trình quản lý, hành chính và dữ liệu liên quan đến sản xuất...', color: '#fff4e6', textColor: '#f97316' },
  { id: 'RPA4', industry: 'RPA trong nhân sự', description: 'Tự động hóa các tác vụ như tuyển dụng, quản lý hồ sơ nhân viên và xử lý lương...', color: '#ffe4e6', textColor: '#e11d48' }
];

function Rpa() {
  return (
    <div>
      <Box className={styles.title}>
        <Typography variant="h3" component="h1" gutterBottom>
          RPA(Robotic Process Automation)
        </Typography>
        <Typography variant="h5">
          Công nghệ tự động hóa sử dụng phần mềm
        </Typography>
      </Box>

      <Box className={styles.khainiem}>
        <Typography variant="body1" align="center">
          Là một công nghệ tự động hóa sử dụng phần mềm (được gọi là “robot”) để tự động hóa các quy trình kinh doanh lặp đi lặp lại...
        </Typography>
      </Box>

      {/* Features Section */}
      <Box className={styles.container}>
        <Grid container spacing={4}>
          <Grid item xs={12} md={6}>
            <Typography variant="h6" className={styles.featureTitle}>
              <span className={styles.icon}>✔</span> Hoạt động trên lớp giao diện người dùng
            </Typography>
            <Typography variant="h6" className={styles.featureTitle}>
              <span className={styles.icon}>✔</span> Tự động hoá quy trình trong chuyển đổi dữ liệu, tạo báo cáo và nhiều tác vụ khác
            </Typography>
            <Typography variant="h6" className={styles.featureTitle}>
              <span className={styles.icon}>✔</span> Tương tác với nhiều hệ thống
            </Typography>
          </Grid>
          <Grid item xs={12} md={6} className={styles.imageRPA}>
            <img src={imgRpa} alt="RPA Illustration" className={styles.image} />
          </Grid>
        </Grid>
      </Box>

      {/* Solutions Section */}
      {/* Solutions Section */}
      {/* Solutions Section */}
      <Box className={styles.solutionsContainer}>
        <Typography variant="h4" className={styles.mainTitle} gutterBottom>
          CallBot RPA <br /> Ứng dụng của RPA trong thực tiễn
        </Typography>
        <Grid container spacing={4} justifyContent="center">
          {industryData.map((solution) => (
            <Grid key={solution.id} item xs={12}>
              <Box className={styles.solutionCard} style={{ backgroundColor: solution.color }}>
                <Typography variant="h6" className={styles.industryTag} style={{ color: solution.textColor }}>
                  {solution.industry}
                </Typography>
                <Typography variant="body2" className={styles.cardContent}>
                  {solution.description}
                </Typography>
              </Box>
            </Grid>
          ))}
        </Grid>

      </Box>



      {/* Video Section for Logistics */}
      <Box className={styles.container2}>
        <Box className={styles.titleLogistic}>
          <Typography variant="h4">RPA trong logistic và chuỗi cung ứng</Typography>
        </Box>

        <Grid container spacing={4}>
          <Grid item xs={12} md={6}>
            <video src={RPAvideo} className={styles.videoRPA1} autoPlay loop muted playsInline />
          </Grid>
          <Grid item xs={12} md={6} className={styles.textContainer1}>
            <Typography variant="h6"><CheckCircle2 className={styles.icon} /> Xử lý đơn hàng tự động</Typography>
            <Typography variant="h6"><CheckCircle2 className={styles.icon} /> Quản lý kho hàng tự động</Typography>
            <Typography variant="h6"><CheckCircle2 className={styles.icon} /> Theo dõi và quản lý giao hàng tự động</Typography>
            <Typography variant="h6"><CheckCircle2 className={styles.icon} /> Tự động hoá nhập và di chuyển dữ liệu</Typography>
          </Grid>
        </Grid>
      </Box>

      {/* Video Section for Finance */}
      <Box className={styles.container3}>
        <Box className={styles.titleFinance}>
          <Typography variant="h4">RPA trong tài chính và kế toán</Typography>
        </Box>

        <Grid container spacing={4}>
          <Grid item xs={12} md={6} className={styles.textContainer2}>
            <Typography variant="h6"><CheckCircle2 className={styles.icon} /> Tự động lập báo cáo tài chính</Typography>
            <Typography variant="h6"><CheckCircle2 className={styles.icon} /> Tự động đối chiếu và nhập liệu</Typography>
            <Typography variant="h6"><CheckCircle2 className={styles.icon} /> Tự động tạo và gửi hoá đơn hàng loạt</Typography>
            <Typography variant="h6"><CheckCircle2 className={styles.icon} /> Tự động nhắc nợ</Typography>
          </Grid>
          <Grid item xs={12} md={6}>
            <video src={RPAvideo2} className={styles.videoRPA2} autoPlay loop muted playsInline />
          </Grid>
        </Grid>
      </Box>

      {/* Video Section for Production */}
      <Box className={styles.container2}>
        <Box className={styles.titleLogistic}>
          <Typography variant="h4">RPA trong quản lý sản xuất</Typography>
        </Box>

        <Grid container spacing={4}>
          <Grid item xs={12} md={6}>
            <video src={RPAvideo3} className={styles.videoRPA1} autoPlay loop muted playsInline />
          </Grid>
          <Grid item xs={12} md={6} className={styles.textContainer1}>
            <Typography variant="h6"><CheckCircle2 className={styles.icon} /> Quản lý tồn kho và nguyên vật liệu</Typography>
            <Typography variant="h6"><CheckCircle2 className={styles.icon} /> Theo dõi sản xuất và báo cáo</Typography>
            <Typography variant="h6"><CheckCircle2 className={styles.icon} /> Quy trình kế toán và tài chính</Typography>
            <Typography variant="h6"><CheckCircle2 className={styles.icon} /> Tự động hoá nhập và di chuyển dữ liệu</Typography>
          </Grid>
        </Grid>
      </Box>
    </div>
  );
}

export default Rpa;
