import React from "react";
import styles from '../../../styles/pages/Introduce/Introduce.module.css';
import image from '../../../assets/logo/imageanhgiangg.png';
import imagesm from '../../../assets/images/sumenh.jpg';
import imagetm from '../../../assets/images/imagetamnhin.jpg'

// Sửa import icon:
import { BsLightbulb, BsStopwatch, BsBuilding, BsHeadset, BsBarChartLine} from 'react-icons/bs';
// Thêm FaHandshake và FaBalanceScaleLeft từ 'react-icons/fa'
import { FaHandshake, FaBalanceScaleLeft } from 'react-icons/fa'; 

// --- Dữ liệu cho phần giá trị cốt lõi ---
const coreValues = [
  {
    icon: <FaHandshake />, // ĐÃ SỬA
    title: "Tôn trọng",
    description: "Tôn trọng là tôn trọng sự khác biệt riêng của mỗi người"
  },
  {
    icon: <BsLightbulb />,
    title: "Đổi mới",
    description: "Đổi mới là thay đổi, làm mới từ ý tưởng đến"
  },
  {
    icon: <BsStopwatch />,
    title: "Hiệu quả",
    description: "Hiệu quả là thực hiện nhiệm vụ đạt được mục tiêu với mức sử dụng nguồn lực ít nhất"
  },
  {
    icon: <BsBuilding />,
    title: "Chuyên nghiệp",
    description: "Chuyên nghiệp là thực hiện đúng các quy chuẩn nghiệp vụ"
  },
  {
    icon: <FaBalanceScaleLeft />, // ĐÃ SỬA (dùng icon này chắc chắn có)
    title: "Chính trực",
    description: "Chính trực là làm điều đúng đắn ngay cả khi không ai quan sát"
  }
];

const featuresData = [
  {
    icon: <BsHeadset />,
    title: "Kết hợp BPO & Công nghệ AI",
    description: "Tiên phong ở Việt Nam trong việc tích hợp dịch vụ thuê ngoài nhân sự với các giải pháp AI contact center"
  },
  {
    icon: <BsBarChartLine />,
    title: "Tập trung vào hiệu quả thực tế",
    description: "Đo lường được ROI, KPI rõ ràng, không dừng ở triển khai công cụ mà hướng đến chuyển đổi thực sự trong thực tiễn kinh doanh."
  },
  {
    icon: <BsBuilding />, // Tái sử dụng icon BsBuilding
    title: "Am hiểu thị trường Việt Nam",
    description: "Vận hành tổng đài cho nhiều doanh nghiệp lớn, AI SPACE thấu hiểu nhu cầu thị trường Việt để tạo giải pháp bản địa hóa theo chuẩn quốc tế."
  }
];

function Introduce(){
    return(
        <div >
            {/* --- Phần Chủ tịch (Giữ nguyên) --- */}
            <div className={styles.container}>
                <div className={styles.image}>
                    <img src={image} alt="ảnh Anh Giang"></img>
                </div>
                <div className={styles.title}>
                    <h1>Chủ Tịch HĐQT </h1>
                    <h2>Cao Bá Giang</h2>
                </div>
                <div className={styles.content}>
                    <h3>LỜI GIỚI THIỆU</h3>
                    <p>Công ty Cổ phần Giải pháp Công nghệ AI Space là doanh nghiệp công nghệ tiên phong trong việc nghiên cứu và phát triển các giải pháp ứng dụng Trí tuệ nhân tạo (AI) và Tự động hoá quy trình RPA nhằm giúp tổ chức và doanh nghiệp tối ưu vận hành, nâng cao năng suất và thúc đẩy chuyển đổi số toàn diện.
                        Với định hướng phát triển các sản phẩm công nghệ lõi “Make in Vietnam”, AI Space tập trung xây dựng nền tảng AI thông minh và Hệ thống RPA linh hoạt, mang lại giá trị thực tế, dễ triển khai và mở rộng cho nhiều lĩnh vực: hành chính công, sản xuất, tài chính, doanh nghiệp vừa và lớn.
                        AI Space không chỉ cung cấp công nghệ, mà còn đồng hành cùng doanh nghiệp trên hành trình số hoá – hướng tới một tương lai tự động hoá, thông minh và bền vững.
                    </p>
                </div>
            </div>
            
            {/* --- Phần Sứ mệnh  --- */}
            <div className={styles.container1}>
                <div className={styles.text1}>
                    <h2>Sứ mệnh</h2>
                    <p>Kết hợp con người, công nghệ, sáng tạo cung cấp dịch vụ trải nghiệm khách hàng vượt trội giúp doanh nghiệp tăng lợi thế cạnh tranh, mang lại sự hài lòng, trung thành và ủng hộ của khách hàng đồng thời tạo ra môi trường làm việc hạnh phúc cho cán bộ nhân viên.</p>
                </div>
                <div className={styles.image2}>
                    <img src={imagesm} alt="hình ảnh sứ mệnh"></img>
                </div>
            </div>

            {/* --- (MỚI) Phần Giá trị Cốt lõi --- */}
            <div className={styles.container2}>
                {/* Cột trái: Tiêu đề */}
                <div className={styles.coreValuesTitle}>
                    <h2>Giá trị cốt lõi</h2>
                    <p>Những nguyên tắc định hướng mọi hoạt động của AI SPACE</p>
                </div>
                {/* Cột phải: Danh sách giá trị */}
                <div className={styles.coreValuesList}>
                    {coreValues.map((value, index) => (
                        <div className={styles.valueItem} key={index}>
                            <div className={styles.valueIcon}>
                                {value.icon}
                            </div>
                            <div className={styles.valueText}>
                                <h3>{value.title}</h3>
                                <p>{value.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
               {/* --- Phần Tầm Nhìn  --- */}
            <div className={styles.container3}>
                {/* Cột trái: Hình ảnh */}
                <div className={styles.image3}>
                    <img src={imagetm} alt="Tầm nhìn MP Transformation" />
                    </div>
                {/* Cột phải: Văn bản */}
                <div className={styles.text3}>
                    <h2>Tầm nhìn</h2>
                    <p>AI SPACE là đơn vị hàng đầu cung cấp dịch vụ nâng tầm trải nghiệm khách hàng.</p>
                </div>
            </div>
              {/* ---Tiên phong kết hợp con người và công nghệ Làm nên sự khác biệt  --- */}
        <div className={styles.container4}>
          {/* Tiêu đề chính */}
          <div className={styles.mainTitle}>
            <h2>Tiên phong kết hợp con người và công nghệ</h2>
            <h3>Làm nên sự khác biệt</h3>
          </div>
          
          {/* Mô tả phụ */}
          <p className={styles.subDescription}>
            Từ nền tảng dịch vụ thuê ngoài nhân sự, MPT ứng dụng AI vào giải pháp tổng đài – với niềm tin rằng công nghệ không thay thế con người, mà trở thành trợ thủ đắc lực để cùng nhau tạo ra giá trị vượt trội.
          </p>

          {/* Lưới 3 cột */}
          <div className={styles.featuresGrid}>
            {featuresData.map((feature, index) => (
              <div className={styles.featureCard} key={index}>
                <div className={styles.featureIcon}>
                  {feature.icon}
                </div>
                <h4 className={styles.featureTitle}>{feature.title}</h4>
                <p className={styles.featureDescription}>{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
            
        </div>
    )
}

export default Introduce;