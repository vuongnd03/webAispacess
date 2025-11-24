import React from "react";
import styles from '../../../styles/pages/QCCAI/AnalystQC.module.css';
import styles1 from '../../../styles/pages/QCAI/OMICSAI.module.css';

import imgdash from '../../../assets/images/dashboard.png';
import img1 from "../../../assets/images/image10.png";
import img2 from "../../../assets/images/image11.png";
import img3 from "../../../assets/images/image12.png";
import img4 from "../../../assets/images/image13.png";
import img5 from "../../../assets/images/image14.png";
import img6 from "../../../assets/images/AIQC.png";
import iconaudio from '../../../assets/icons/audio.png';
import dashboardqc from '../../../assets/images/dashboardqc.png';

import { AlertTriangle } from "lucide-react";

function AnalystQC() {

  const issues = [
    {
      title: 'Chi phí cao nhưng hiệu quả thấp',
      content: 'QC thủ  công thường chỉ kiểm soát được một tỷ lệ rất nhỏ (dưới 5%) cuộc gọi.Nguồn lực tốn kém nhưng kế quả không tương xứng',
    },
    {
      title: 'Đánh giá thiếu khách quan và không đồng nhất',
      content: 'Đánh giá phụ thuộc vào cảm tính, thiếu thống nhất tiểu chuẩn dẫn đến kết quả sai lệch , khó phản ánh đúng ănng lực đội ngũ và trải nghiệp khách hàng.',
    },
    {
      title: 'Nguy cơ bỏ sót lỗi nghiêm trọng',
      content: 'Tỷ lệ kiểm tra hạn chế, nhiều sai sót về chính sách, kịch bản hay tư vấn chuyên môn, gây rủi ro cho cả chất lượng dịch vụ và uy tín thương hiệu',
    },
    {
      title: 'Thiếu dữ liệu phân tích để cải thiện',
      content: 'Thiếu bức tranh tổng thể về xu hướng hay vấn đề lặp lại do báo cáo rời rạc , thủ công, không đáp ứng tính real-time và thiếu công cụ phân tích chuyên sâu',
    },
    {
      title: 'Phản hồi và điều chỉnh chậm trễ',
      content: 'Kiểm tra và báo cáo chậm khiến sai sót của agent kéo dài nhiều ngày, ảnh hưởng trực tiếp đến trải nghiệm khách hàng và hiệu quả vận hành tổng đài'
    }
  ]

  const cardData = [
          {
              id: 1,
              image: img1,
              title: 'X3 năng suất của tổng đài viên',
          },
          {
              id: 2,
              image: img2,
              title: 'Nâng cao chất lượng dịch vụ',
          },
          {
              id: 3,
              image: img3,
              title: 'Tối ưu chi phí vận hành, ổn định đội ngũ CSKH',
          },
          {
              id: 4,
              image: img4,
              title: 'Báo cáo realtime, đo lường chính xác',
          },
          {
              id: 5,
              image: img5,
              title: 'Tăng trưởng doanh thu bền vững',
          },
      ];
   const industryData = [
  {
    id: 'bfsi',
    industry: 'BFSI',
    description: 'Khối lượng giao dịch và khiếu nại lớn mỗi ngày đòi hỏi phản hồi nhanh, chính xác. OmicX giúp hợp nhất đa kênh, giảm thời gian xử lý và tăng mức độ hài lòng, giữ chân khách hàng lâu dài.',
    color: '#e0f2fe', // Màu Xanh nhạt
    textColor: '#0284c7'
  },
  {
    id: 'education',
    industry: 'Giáo dục - Tuyển sinh',
    description: 'Mùa tuyển sinh cao điểm dễ quá tải tổng đài. OmicX giúp tự động hoá chăm sóc, theo dõi hành trình học viên, đồng thời hỗ trợ đội ngũ telesale và CSKH tăng tỷ lệ chuyển đổi.',
    color: '#e0f8e9', // Màu Xanh lá nhạt
    textColor: '#16a34a'
  },
  {
    id: 'retail',
    industry: 'TMĐT - Bán lẻ',
    description: 'Số lượng đơn hàng và yêu cầu hỗ trợ cực lớn trên nhiều kênh. OmicX hợp nhất thông tin, cá nhân hoá dịch vụ và tối ưu trải nghiệm để thúc đẩy doanh thu và tần suất mua lại.',
    color: '#fff4e6', // Màu Cam nhạt
    textColor: '#f97316'
  },
  {
    id: 'healthcare',
    industry: 'Y tế - Chăm sóc sức khỏe',
    description: 'Khách hàng cần tư vấn kịp thời, chính xác và cá nhân hoá. OmicX hỗ trợ đội ngũ CSKH qua Agent Assist, ghi chú tự động, khuyến nghị trả lời và theo dõi lịch sử bệnh nhân xuyên suốt.',
    color: '#ffe4e6', // Màu Hồng nhạt
    textColor: '#e11d48'
  },
  {
    id: 'logistic',
    industry: 'Logistic',
    description: 'Với yêu cầu cập nhật trạng thái giao hàng, giải đáp thắc mắc liên tục, OmicX cung cấp báo cáo realtime, giúp doanh nghiệp nắm bắt vấn đề và nâng cao sự tin cậy của dịch vụ.',
    color: '#dffcfa', // Màu Ngọc lam nhạt
    textColor: '#0d9488'
  },
  {
    id: 'telecom',
    industry: 'Viễn thông',
    description: 'Khối lượng khách hàng khổng lồ và đa dạng kênh liên hệ. OmicX giúp giảm áp lực tổng đài, hợp nhất dữ liệu, đồng thời nâng cao hiệu quả giải quyết sự cố và gia tăng sự trung thành của khách hàng.',
    color: '#f3e8ff', // Màu Tím nhạt
    textColor: '#9333ea'
  }
];

  return (
    <div>

      <div className={styles.title}>
        <h1>Trợ lý AI giám sát <br />
            tổng đài thông minh
        </h1>
        <p>Giải pháp AI tự động đánh giá 100% cuộc gọi, giúp doanh nghiệp tiết kiệm đến 70% chi phí QC, nâng 30% mức độ hài lòng khách hàng</p>
      </div>

      <div className={styles.imgdash}>
        <img src={imgdash} alt="Dashboard" className={styles.image} />
      </div>

      <div className={styles.title2}>
        <h1>Những nút thắt của doanh nghiệp khi <br /> QC thủ công</h1>
      </div>

            {/* 4 khối vấn đề */}
      <div className={styles.issuesGrid}>
        {issues.map((item, index) => (
          <div key={index} className={styles.issueCard}>
            <div className={styles.iconWrapper}>
              <AlertTriangle className={styles.icon} />
            </div>
            <div className={styles.textContent}>
              <h3>{item.title}</h3>
              <p>{item.content}</p>
            </div>
          </div>
        ))}
        </div>

        {/* 5 khối vấn đề */}
                
        <div className={styles1.featuresSection}>
            <div className={styles.title2}>
               <h2>Lời giải toàn diện từ OMICX AI</h2>
              </div>
              <div className={styles1.featuresGrid}>
                    {cardData.map((card) => (
                  <div key={card.id} className={styles1.featureCard}>
                           <img src={card.image} alt={card.title} className={styles1.featureImage} />                              <h3 className={styles.featureTitle}>{card.title}</h3>
                   </div>
                    ))}
              </div>
        </div>
        
        <div className={styles.title3}>
            <h2>Tính năng & Công nghệ CallBot QC</h2>
            <h3>Bộ công cụ AI toàn diện cho kiểm soát chất lượng</h3>
        </div>
        
        <div className={styles.featureSection}>
            {/* Cột bên trái - hình ảnh */}
            <div className={styles.imageWrapper}>
              <img src={img6} alt="AI QC Features" className={styles.featureImage} />
            </div>

            {/* Cột bên phải - nội dung và icon */}
            <div className={styles.textWrapper}>
              <div className={styles.titleRow}>
                <img src={iconaudio} alt="Audio Icon" className={styles.audioIcon} />
                <h2>Nhận diện và chuyển đổi giọng nói chính xác</h2>
              </div>
              <ul>
                <li>Chuyển đổi Voice-to-Text với độ chính xác trên 90%</li>
                <li>Tách giọng người trong văn bản đạt trên 90%</li>
                <li>
                  Voice Activity Detection (VAD) và Auto Speech Recognition (ASR) chuyên cho tiếng Việt
                </li>
              </ul>
            </div>
          </div>

          <div className={styles.DashboardSection}>
            {/* Bên trái - nội dung và icon */}
            <div className={styles.textWrapperp}>
              <div className={styles.titleRoww}>
                <img
                  src={iconaudio}
                  alt="Dashboard Icon"
                  className={styles.audioIcons}
                />
                <h2>Phân tích & đánh giá chất lượng cuộc gọi</h2>
              </div>
              <ul>
                <li>Phát hiện từ khoá cấm với độ chính xác trên 85%</li>
                <li>Gợi ý mức độ cảm xúc, độ chính xác 80–85%</li>
                <li>Chấm điểm QC theo tiêu chí thiết lập, đạt trên 90%</li>
                <li>Tổng hợp nội dung và báo cáo chi tiết + tốc độ xử lý nhanh</li>
              </ul>
            </div>

            {/* Bên phải - hình ảnh */}
            <div className={styles.imagedash}>
              <img src={dashboardqc} alt="AI QC Features" className={styles.dashImage} />
            </div>
          </div>

           <div className={styles.title4}>
              <div className={styles.titleHeader}>
                <img
                  src={iconaudio}
                  alt="Dashboard Icon"
                  className={styles.audioIconss}
                />
                <h2>Phân tích & đánh giá chất lượng cuộc gọi dựa theo các tiêu chí riêng</h2>
              </div>

              <h3>
                Hệ thống được thiết kế để dễ dàng tích hợp và tuỳ chỉnh theo nhu cầu doanh nghiệp
              </h3>

              <div className={styles.listRow}>
                <ul>
                  <li>Hiển thị kết quả gần real-time</li>
                  <li>Dễ dàng kết nối CRM, ERP, CMS qua API</li>
                  <li>Triển khai On-premise, hỗ trợ White Label (OEM)</li>
                </ul>

                <ul>
                  <li>Có khả năng nâng cấp, tích hợp với ChatGPT và công nghệ NLP</li>
                  <li>Module xử lý tín hiệu tổng đài IP thành tín hiệu thời gian thực</li>
                  <li>Hệ thống linh hoạt, cho phép customize theo quy trình riêng</li>
                </ul>
              </div>
            </div>

               <div className={styles1.solutionsContainer}>
                    <h2 className={styles1.mainTitle}>
                      CallBot QC <br /> Nâng chuẩn dịch vụ tổng đài trên mọi lĩnh vực
                    </h2>
                    <div className={styles1.solutionsGrid}>
                      {industryData.map((solution) => (
                        <div 
                          key={solution.id} 
                          className={styles1.solutionCard}
                          style={{ '--card-accent-color': solution.color }} // Truyền màu vào CSS
                        >
                          <div className={styles1.industryTag}>
                            <h3 style={{ color: solution.textColor }}>{solution.industry}</h3>
                          </div>
                          <div className={styles1.cardContent}>
                            <p>{solution.description}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
              
    </div>
  );
}
export default AnalystQC;