import styles from "../../../styles/pages/AICallbot.module.css";
import OmiBotCard from "../AI_Callbot/OmiBotCard";
import { AlertTriangle } from "lucide-react";
import img1 from "../../../assets/images/OmiCX-2.png";
import img2 from "../../../assets/images/OmiCX-1.png";
import img3 from "../../../assets/images/OmiCX-3.png";
import img4 from "../../../assets/images/OmiCX-4.png";

import {
  FaUserTie,     // chuyên gia
  FaChartLine,   // biểu đồ
  FaHandshake,   // bắt tay
  FaMedal,       // huy chương
  FaMoneyBillWave // chi phí
} from "react-icons/fa";

function AICallbot() {
  const issues = [
    {
      title: 'Chi phí nhân sự “ăn mòn” lợi nhuận',
      desc: 'Team telesale nội bộ tốn kém từ lương, thưởng, đào tạo đến quản lý. Nhân sự thường xuyên nghỉ việc, hiệu suất dao động, chi phí tăng nhưng kết quả không tương xứng.'
    },
    {
      title: 'Bỏ lỡ data “nóng” vì quá tải cuộc gọi',
      desc: 'Khi lượng khách hàng tiềm năng tăng đột biến nhưng đội telesale không đủ người để gọi, chỉ cần chậm vài ngày, hàng ngàn cơ hội rơi vào tay đối thủ.'
    },
    {
      title: 'Chất lượng dịch vụ thiếu ổn định',
      desc: 'Nhân sự khó duy trì chất lượng ổn định hoặc thiếu kiên nhẫn với khách hàng, khó phản hồi hiệu quả ngoài giờ hành chính hay các dịp lễ Tết.'
    },
    {
      title: 'Khó mở rộng và đo lường liên tục',
      desc: 'Đội ngũ nhân sự khó mở rộng, tinh gọn theo thực tế nhu cầu hoạt động. Báo cáo thủ công, rời rạc, chậm ra quyết định để tối ưu chiến dịch.'
    },
  ];

  const cards = [
    {
      img: img1,
      title: "Giảm 60% chi phí nhân sự",
      desc: "Tinh gọn số lượng telesale mà vẫn duy trì hiệu suất – giảm gánh nặng chi phí tuyển dụng, đào tạo, quản lý vận hành."
    },
    {
      img: img2,
      title: "Gọi hàng ngàn cuộc cùng lúc – không bỏ sót lead",
      desc: "Xử lý hàng nghìn cuộc gọi/ngày, khai thác ngay data “nóng”, tăng tốc tiếp cận khách hàng tiềm năng."
    },
    {
      img: img3,
      title: "Hoạt động ổn định 100% – không mệt, không sai thông tin",
      desc: "Giọng nói chuẩn vùng miền, xử lý tình huống linh hoạt nhưng đúng kịch bản – kể cả ngoài giờ hành chính, cuối tuần, lễ Tết."
    },
    {
      img: img4,
      title: "Dễ mở rộng – dễ đo lường – dễ tích hợp",
      desc: "Mở rộng linh hoạt, tích hợp CRM mượt mà, theo dõi hiệu suất real-time cho từng chiến dịch."
    }
  ];
 const card1 = [
  {
    icon: <FaUserTie />,
    title: "Đội ngũ chuyên gia 23+ năm kinh nghiệm",
    desc: "Thực chiến trong nhiều lĩnh vực, đội ngũ MPT xây dựng kịch bản chuyên sâu theo ngành, nâng cao hiệu quả gọi.",
  },
  {
    icon: <FaChartLine />,
    title: "Xử lý nhiều case top ngành",
    desc: "Từ ngân hàng, giáo dục đến thu hồi nợ… MPT đã chinh phục các ngành có yêu cầu cao về nghiệp vụ, dữ liệu và khả năng tương tác.",
  },
  {
    icon: <FaHandshake />,
    title: "Đội ngũ đồng hành, cam kết tăng dần tỷ lệ chuyển đổi",
    desc: "Không chỉ cung cấp giải pháp, chúng tôi liên tục tư vấn – chăm sóc – tinh chỉnh dựa trên dữ liệu và hiểu biết chuyên sâu về ngành.",
  },
  {
    icon: <FaMedal />,
    title: "Giải pháp ngang tầm các tên tuổi lớn",
    desc: "OmiBot được phát triển từ nền tảng công nghệ đứng top tại các cuộc thi AI & NLP, tương đương với các nhà cung cấp lớn như FPT, Viettel, Vbee.",
  },
  {
    icon: <FaMoneyBillWave />,
    title: "Chi phí tối ưu, tính theo cuộc gọi",
    desc: "Doanh nghiệp dễ dàng kiểm soát ngân sách, không lo phát sinh như các mô hình tính theo giây.",
  },
];

const industries = [
  {
    title: "BFSI",
    desc: "Ngành tài chính – bảo hiểm cần phản hồi khách cực nhanh, tuân thủ nghiêm ngặt và xử lý quy trình lặp đi lặp lại với khối lượng lớn. OmiBot giúp gọi ra đồng loạt, tư vấn đúng kịch bản, không sai sót và dễ dàng tích hợp CRM để kiểm soát toàn chiến dịch.",
    color: "#EAF3FF",
  },
  {
    title: "Giáo dục – Tuyển sinh",
    desc: "Theo giai đoạn, các đơn vị giáo dục có lượng data đồ sộ và rất lớn, trong khi đội ngũ telesale khó mở rộng kịp. OmiBot giúp lọc, xác minh và tiếp cận học viên tiềm năng 24/7, đảm bảo không bỏ sót lead nào trong giai đoạn cao điểm.",
    color: "#E6F8EE",
  },
  {
    title: "TMĐT – Bán lẻ",
    desc: "Ngành bán lẻ xử lý hàng chục ngàn đơn/ngày, trong khi đội CSKH và telesale khó đáp ứng kịp. OmiBot giúp tự động hóa toàn bộ quy trình gọi ra – từ xác nhận đơn đến chăm sóc khách, giữ chân và kích hoạt lại người mua cũ.",
    color: "#FFEFE3",
  },
  {
    title: "Y tế – Chăm sóc sức khỏe",
    desc: "Ngành y tế cần giao tiếp chính xác, liên tục và nhân văn với từng bệnh nhân, trong khi tổng đài thường quá tải. OmiBot hỗ trợ các cuộc gọi đến và đi tự động với kịch bản cá nhân hóa, giao tiếp tự nhiên, kết nối không gián đoạn.",
    color: "#FFE9ED",
  },
  {
    title: "Logistics – Vận chuyển",
    desc: "Ngành vận chuyển cần xử lý khối lượng lớn cuộc gọi lặp đi lặp lại như xác nhận đơn, thông báo trạng thái, nhắc thanh toán… OmiBot giúp tự động hóa toàn trình, phản hồi nhanh, chính xác và nhất quán.",
    color: "#E8F8F8",
  },
  {
    title: "Luật – Dịch vụ tư vấn chuyên ngành",
    desc: "Các đơn vị pháp lý thường tiếp nhận khối lượng lớn cuộc gọi và cần gọi ra theo chiến dịch. OmiBot giúp tự động hóa tiếp nhận, phản hồi và gọi ra đúng lúc – đúng người, đảm bảo tính chuyên nghiệp, chính xác trong từng cuộc gọi.",
    color: "#F3E9FF",
  },
  {
    title: "Viễn thông – Công nghệ",
    desc: "Doanh nghiệp sở hữu hàng triệu khách hàng, đội ngũ khó xử lý hết khối lượng tương tác hằng ngày. OmiBot giúp tự động hoá cuộc gọi 2 chiều – giảm tải cho tổng đài và tăng tốc tiếp cận khách hàng.",
    color: "#F3E9FF",
  },
];

  return (
    <div className={styles.title}>
      <h1>Trợ lý Hotline AI cho Telesale & Chăm sóc khách hàng</h1>
      <p>Đột phá hiệu suất X5, tinh gọn bộ máy giảm 40%.</p>
      <p>Giọng tự nhiên, xử lý thông minh mọi tình huống, X2 tỷ lệ chuyển đổi.</p>

      {/* Card OmiBot */}
      <div className={styles.omibotContainer}>
        <OmiBotCard />
      </div>

      {/* Tiêu đề 2 */}
      <div className={styles.title2}>
        <h1>Khi Telesale/CSKH trở thành "điểm nghẽn" của</h1>
        <h1>doanh nghiệp</h1>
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
      {/* Tiêu đề 3  CALLBOT*/ }
      <div className={styles.omibotSection}>
      <div className={styles.omibotHeader}>
        <h1>HOTLINE AI</h1>
        <p>Tự động hoá đến 1 triệu<br />cuộc gọi/ngày</p>
      </div>

      <div className={styles.omibotGrid}>
        {cards.map((card, index) => (
          <div key={index} className={styles.omibotCard}>
            <img src={card.img} alt={card.title} className={styles.omibotImage} />
            <div className={styles.omibotText}>
              <h3>{card.title}</h3>
              <p>{card.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
    
     <section className={styles.wrapper}>
      <div className={styles.header}>
        <h2>Không chỉ là phần mềm</h2>
        <h3>
          Là một hệ sinh thái dịch vụ trọn gói, <span>chuyên sâu</span>
        </h3>
        <p>
          MPT mang đến một quy trình triển khai toàn diện – từ tư vấn, thiết kế
          kịch bản đến vận hành, đo lường và tối ưu – giúp doanh nghiệp đạt hiệu
          quả thực sự trong từng chiến dịch.
        </p>
      </div>

      <div className={styles.grid}>
        {card1.map((item, index) => (
          <div key={index} className={styles.card1}>
            <div className={styles.iconBox}>{item.icon}</div>
            <div className={styles.cardtext}>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>

        {/*Session4*/}

      <section className={styles.wrapper2}>
      <div className={styles.header2}>
      <h2>
        Ứng dụng đa ngành – Linh hoạt cho mọi bài toán<br />
        chăm sóc và bán hàng?
      </h2>
    </div>

      <div className={styles.grid2}>
        {industries.map((item, index) => (
          <div
            key={index}
            className={styles.card2}
            style={{ backgroundColor: item.color }}
          >
            <h3>{item.title}</h3>
            <p>{item.desc}</p>
          </div>
        ))}
      </div>
      </section>

           {/*Liên hệ*/}
           <section className={styles.contact}>
      <div className={styles.contactSection}>
        <h2>Nâng tầm telesale & chăm sóc khách hàng với AI Callbot</h2>
        <p>Liên hệ ngay để được tư vấn giải pháp phù hợp nhất cho doanh nghiệp bạn!</p>
        <h2>Số điện thoại : 0342088618</h2>
      </div>
      </section>

    </div>
  );
}

export default AICallbot;
