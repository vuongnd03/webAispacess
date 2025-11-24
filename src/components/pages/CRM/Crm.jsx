import React, { useState } from "react";

import styles from "../../../styles/pages/CRM/Crm.module.css";
import imagecrm from "../../../assets/images/imagecrm.png";
import crmpeople from "../../../assets/images/crmpeople.png";
import feature1 from "../../../assets/logo/tinhnang1.png";
import feature2 from "../../../assets/logo/tinhnang2.png";
import feature3 from "../../../assets/logo/tinhnang3.png";
import feature4 from "../../../assets/logo/tinhnang4.png";
import feature5 from "../../../assets/logo/tinhnang5.png";
import feature6 from "../../../assets/logo/tinhnang6.png";
import feature7 from "../../../assets/logo/tinhnang7.png";
import feature8 from "../../../assets/logo/tinhnang8.png";
import feature9 from "../../../assets/logo/tinhnang9.png";

function Crm() {
    const text = "Đối tượng sử dụng phần mềm CRM";

    const features = [
  {
    icon: feature1,
    title: "QUẢN LÝ KHÁCH HÀNG",
    text: "Quản lý toàn bộ thông tin của khách hàng như thông tin liên hệ, đặc điểm khách hàng, nhật ký giao dịch... Cho phép phân nhóm, phân loại, tìm kiếm, chia sẻ khách hàng & tùy biến chỉnh sửa dễ dàng, nhanh chóng",
  },
  {
    icon: feature2,
    title: "MARKETING AUTOMATION",
    text: "Nền tảng để tự động hóa các quy trình marketing như đồng bộ dữ liệu khách hàng, phân khúc khách hàng, nuôi dưỡng tiềm năng và chăm sóc khách hàng",
  },
  {
    icon: feature3,
    title: "HỖ TRỢ BÁN HÀNG",
    text: "Mang đến các công cụ hỗ trợ bán hàng cần thiết để thực hiện công việc hiệu quả nhất. Tự động hóa quy trình bán hàng, thúc đẩy nhanh chóng các giai đoạn bán hàng - cơ hội, báo giá, hợp đồng",
  },
  {
    icon: feature4,
    title: "SUPPORT",
    text: "Tính năng đặc biệt hữu ích cho việc hỗ trợ khách hàng qua Ticket, Survey nhằm mục tiêu mang lại trải nghiệm hài lòng nhất cho khách hàng",
  },
  {
    icon: feature5,
    title: "TÍCH HỢP ĐA KÊNH",
    text: "Kết nối với khách hàng trên mọi kênh như email, tổng đài, mạng xã hội, website… nhằm tăng hiệu quả và xác định điểm chạm tốt nhất",
  },
  {
    icon: feature6,
    title: "QUẢN LÝ CÔNG VIỆC",
    text: "Xây dựng quy trình làm việc chuẩn hóa qua module dự án: giao việc, nhắc việc, kiểm soát tiến độ, đánh giá KPI đảm bảo hiệu suất làm việc cao nhất",
  },
  {
    icon: feature7,
    title: "Quản trị",
    text: "Quản lý và đánh giá hiệu suất của mọi hoạt động và chia thành các mục tiêu có thể lượng hóa được bằng biểu đồ, báo cáo & phân quyền bảo mật",
  },
  {
    icon: feature8,
    title: "Mobile App",
    text: "Mang đến trải nghiệm CRM trên App Mobile, truy cập dữ liệu và quản lý bán hàng mọi lúc mọi nơi. Quản lý nhân viên theo thời gian thực qua định vị GPS",
  },
  {
    icon: feature9,
    title: "Dễ dàng tích hợp ERP",
    text: "Tích hợp Crm cùng ERP qua cổng API sẽ giúp bộ máy doanh nghiệp được phát huy một cách hiệu quả nhất. Crm đẩy mạnh doanh thu cho doanh nghiệp. ERP giảm thiểu chi phí quản lý giúp doanh nghiệp thông qua việc loại bỏ các thao tác thừa.",
  }
];

 const [activeIndex, setActiveIndex] = useState(null);

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };
    const faqs = [
  {
    question: "Tôi đang dùng phần mềm cũ, chuyển dữ liệu sang AI SPACE CRM theo dõi tiếp được không?",
    answer: "Chắc chắn được, doanh nghiệp có thể nhập khẩu lên phần mềm hàng loạt, nhanh chóng qua file Excel, CSV,…",
  },
  {
    question: "Dữ liệu khách hàng lưu trữ trên AI SPACE CRM có đảm bảo tính bảo mật dữ liệu không?",
    answer: "MISA AMIS CRM áp dụng tiêu chuẩn An ninh thông tin ISO 27000 và đã được các tổ chức có thẩm quyền đánh giá và cấp chứng chỉ của tổ chức quốc tế ISO. Đảm bảo thông tin của khách hàng và nội bộ công ty ở mức cao nhất trước các nguy cơ như bị phá hủy vì bất cứ lý do nào.",
  },
  {
    question: "Khả năng kết nối của AI SPACE CRM như nào?",
    answer: "Khả năng kết nối API với nhiều hệ thống bao gồm những phần mềm cùng hệ sinh thái của MISA AMIS (AMIS aiMarketing, AMIS Kế Toán, AMIS Khuyến Mại…) và các giải pháp bên ngoài ( Voice IP, Email Marketing: Mailchimp, Zetamail…)",
  },
  {
    question: "AI SPACE CRM đã triển khai cho những đơn vị lĩnh vực, ngành nghề nào?",
    answer: "MISA đã triển khai giải pháp CRM cho hơn 150.000 doanh nghiệp với đa dạng lĩnh vực ngành nghề: Dược phẩm, Máy móc thiết bị, Giáo dục, Văn phòng phẩm, Hoá mỹ phẩm, Thực phẩm, Quảng cáo – Sự kiện, Bao bì, Vật liệu xây dựng, Nội thất,…",
  },
  {
    question: "Giá AI SPACE CRM bao nhiêu?",
    answer: "Giải pháp MISA AMIS CRM tính giá theo số lượng user sử dụng.Gói Standard: 80.000 đ /user/tháng.Gói Professional: 100.000 đ/1 user/tháng. Gói Enterprise: 120.000 đ/1 user/tháng",
  },
  {
    question: "Sử dụng phần mềm có mất chi phí phát sinh hay bảo trì bảo hành gì không?",
    answer: "Không, chỉ tính duy nhất phí thuê bao hàng năm, ngoài ra không phát sinh thêm phụ phí gì. Trường hợp phần mềm có ra mắt tính năng mới thì khách hàng được cập nhật miễn phí",
  },
  {
    question: "AI SPACE CRM có kết nối được với phần mềm kế toán khác không?",
    answer: "Phần mềm CRM luôn hỗ trợ mở cổng API để doanh nghiệp có thể kết nối tới phần mềm bên ngoài",
  },
  {
    question: "Triển khai phần mềm có lâu không, có dễ sử dụng không?",
    answer: "Phần mềm có giao diện thân thiện, dễ sử dụng và triển khai nhanh chóng từ 1-4 tuần tuỳ thuộc quy trình quản lý doanh nghiệp đơn giản hay phức tạp.",
  },
  {
    question: "Sau khi mua phần mềm thì việc đào tạo và hỗ trợ như thế nào?",
    answer: "Khách hàng được lên lộ trình chi tiết tham gia các buổi đào tạo, sau khi được đào tạo và hỗ trợ trong vòng 30 ngày sẽ có nhân viên chăm sóc khách hàng riêng tiếp nhận và điều phối các kênh hỗ trợ sau bán, đảm bảo đầu ra khách hàng sử dụng tốt và hiệu quả.",
  },
];

  return (
    <div>
      <div className={styles.title}>
        <h1>
          Giải pháp CRM cho doanh nghiệp <br />
          Từ quản lý đến tăng trưởng
        </h1>
        <div className={styles.textRow}>
          <h3>Phần mềm CRM là công cụ giúp doanh nghiệp kết nối và tương tác toàn diện với khách
            hàng từ khi tiếp xúc lần đầu tiên cho đến khi chốt giao dịch. Thay vì
            phải sử dụng nhiều bảng tính, cơ sở dữ liệu rời rạc và ứng dụng riêng
            lẻ để theo dõi thông tin khách hàng, CRM tập hợp tất cả vào một hệ thống
            duy nhất.</h3>
        </div>
      </div>
      <div className={styles.imageContainer}>
        <img src={imagecrm} alt="CRM Illustration" className={styles.imagecrm} />
      </div>
       <div className={styles.title2}>
      <h1>
        {text.split("").map((char, index) => (
          <span
            key={index}
            style={{ animationDelay: `${index * 0.05}s` }} // mỗi chữ trễ 0.05s
          >
            {char === " " ? "\u00A0" : char}
          </span>
        ))}
      </h1>
    </div>
    
    <div className={styles.section}>
        <div className={styles.imagecrmpeolple}>
            <img src={crmpeople} alt="CRM People Illustration" className={styles.crmpeople} />
        </div>
        <div className={styles.texttitle}>
            <h3>Nhân viên marketing</h3>
            <h3>Nhân viên hỗ trợ, chăm sóc khách hàng</h3>
            <h3>Quản lý và lãnh đạo</h3>
            <h3>Bộ phận kế toán và tài chính</h3>
            <h3>Nhân viên hỗ trợ kỹ thuật (đối với các doanh nghiệp cung cấp dịch vụ liên quan đến kỹ thuật)</h3>
            <h3>Chuyên viên quản lý quan hệ đối tác</h3>
        </div>
    </div>

     <div className={styles.featuresSection}>
      <h1 className={styles.mainTitle}>
        Các tính năng ưu việt của phần mềm Quản lý khách hàng
      </h1>
      <div className={styles.grid}>
        {features.map((item, index) => (
          <div key={index} className={styles.featureCard}>
            <img src={item.icon} alt={item.title} className={styles.icon} />
            <h3 className={styles.title}>{item.title}</h3>
            <p className={styles.text}>{item.text}</p>
            <a href="#" className={styles.link}>Xem thêm</a>
          </div>
        ))}
      </div>
    </div>

        <div className={styles.faqSection}>
      <h1 className={styles.title}>Câu hỏi thường gặp</h1>
      <div className={styles.faqList}>
        {faqs.map((item, index) => (
          <div key={index} className={styles.faqItem}>
            <div className={styles.faqQuestion} onClick={() => toggleFAQ(index)}>
              <span>{index + 1}. {item.question}</span>
              <span className={styles.icon}>
                {activeIndex === index ? "−" : "+"}
              </span>
            </div>
            {activeIndex === index && (
              <div className={styles.faqAnswer}>
                {item.answer}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>

        

    </div>
  );
}

export default Crm;
