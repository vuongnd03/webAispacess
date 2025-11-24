import React from "react";
import styles from '../../../styles/pages/QCAI/OMICSAI.module.css';
import { AlertTriangle } from "lucide-react";
import img1 from "../../../assets/images/image10.png";
import img2 from "../../../assets/images/image11.png";
import img3 from "../../../assets/images/image12.png";
import img4 from "../../../assets/images/image13.png";
import img5 from "../../../assets/images/image14.png";
import video from "../../../assets/video/Qcmpp.mp4";

function OMICXAI() {
     const issues = [
    {
      title: 'Phản hồi chậm, chất lượng dịch vụ thấp',
      desc: '89% khách hàng mong đợi phản hồi nhanh chóng, nhưng tổng đài truyền thống thường xử lý chậm, khiến tỷ lệ rời bỏ tăng cao.'
    },
    {
      title: 'Thông tin phân mảnh, lãng phí data',
      desc: 'Dữ liệu không đồng bộ tạo nên trải nghiệm thiếu liền mạch, bỏ lỡ nhiều cơ hội chuyển đổi tiềm năng.'
    },
    {
      title: 'Thiếu đo lường, chậm cải thiện',
      desc: 'Với báo cáo thủ công, doanh nghiệp chậm ra quyết định, khó khăn trong các quyết định cải thiện hiệu suất.'
    },
    {
      title: 'Năng suất thấp, chi phí cao',
      desc: 'Nhiều công việc trùng lặp khiến hiệu quả làm việc thấp, doanh nghiệp phải tăng nhân sự làm tăng chi phí vận hành.'
    },
    {
        title: 'Thiếu ổn định đội ngũ nhân sự',
        desc: 'Năng suất thấp và áp lực công việc cao khiến nhân sự dễ nghỉ việc, tăng gánh nặng vận hành và giảm chất lượng dịch vụ.',
    }
  ];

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
                <h1>OMICX</h1>
                <h2>AI Contact Center Hợp nhất đa kênh trên 1 giao diện</h2>
                <p>Giảm 70% thời gian xử lý, tăng 45% độ hài lòng của khách hàng, X3 năng suất mà không cần mở rộng nhân sự.</p>
            </div>
            <div className={styles.containergrid}>
                <div className={styles.titlegrid1}>
                    <h2>Tăng năng suất</h2>
                </div>
                <div className={styles.titlegrid1}>
                    <h2>Giảm thời gian xử lý tới 70%</h2>
                </div>
            </div>
            <div className={styles.container}>
                 <video
                    className={styles.backgroundVideo}
                    src={video}
                    autoPlay
                    loop
                    muted
                    playsInline
                    controls={false}
                    preload="auto"
                />
            </div>
            <div className={styles.title2}>
                <h2>
                    Bài toán nhức nhối của doanh nghiệp <br /> 
                    Chi phí tăng, hiệu suất giảm
                </h2>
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
              <p>{item.desc}</p>
            </div>
          </div>
        ))}
        </div>

        {/* 5 khối vấn đề */}
        
        <div className={styles.featuresSection}>
                <div className={styles.title2}>
                    <h2>Lời giải toàn diện từ OMICX AI</h2>
                </div>
                <div className={styles.featuresGrid}>
                    {cardData.map((card) => (
                        <div key={card.id} className={styles.featureCard}>
                            <img src={card.image} alt={card.title} className={styles.featureImage} />
                            <h3 className={styles.featureTitle}>{card.title}</h3>
                        </div>
                    ))}
                </div>
            </div>

      <div className={styles.solutionsContainer}>
      <h2 className={styles.mainTitle}>
        OmiCX trong hành trình <br /> chuyển đổi số của các ngành
      </h2>
      <div className={styles.solutionsGrid}>
        {industryData.map((solution) => (
          <div 
            key={solution.id} 
            className={styles.solutionCard}
            style={{ '--card-accent-color': solution.color }} // Truyền màu vào CSS
          >
            <div className={styles.industryTag}>
              <h3 style={{ color: solution.textColor }}>{solution.industry}</h3>
            </div>
            <div className={styles.cardContent}>
              <p>{solution.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>

        </div>
    );
}
export default OMICXAI;