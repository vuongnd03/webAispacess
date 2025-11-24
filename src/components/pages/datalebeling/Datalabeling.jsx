import styles from "../../../styles/pages/AICallbot.module.css";
import { AlertTriangle } from "lucide-react";
import img1 from "../../../assets/images/OmiCX-2.png";
import img2 from "../../../assets/images/OmiCX-1.png";
import img3 from "../../../assets/images/OmiCX-3.png";
import img4 from "../../../assets/images/OmiCX-4.png";
import img5 from "../../../assets/images/gannhan1.jpg";

import {
  FaUserTie,
  FaChartLine,
  FaHandshake,
  FaMedal,
  FaMoneyBillWave
} from "react-icons/fa";

function Datalebling() {
  const issues = [
    {
      title: "Dữ liệu kém chất lượng làm sai lệch mô hình",
      desc: "80% lỗi AI xuất phát từ dữ liệu không đầy đủ, không đồng nhất hoặc gán nhãn sai. Điều này khiến mô hình hoạt động thiếu ổn định và khó scale."
    },
    {
      title: "Thiếu nhân lực gán nhãn chuyên môn",
      desc: "Nhiều doanh nghiệp không có đội data labeling nội bộ khiến tiến độ chậm, chi phí vận hành cao và phụ thuộc nhân sự thời vụ."
    },
    {
      title: "Không kiểm soát được độ chính xác",
      desc: "Gán nhãn thủ công, không có quy trình QA/QC chuẩn dễ dẫn đến sai sót, giảm chất lượng đầu ra và tốn thời gian review lại."
    },
    {
      title: "Khó mở rộng khi dữ liệu tăng nhanh",
      desc: "Khi dự án AI mở rộng, khối lượng dữ liệu tăng đột biến. Thiếu workflow chuyên nghiệp khiến đội vận hành quá tải và tắc nghẽn."
    },
  ];

  const cards = [
    {
      img: img1,
      title: "Tiết kiệm 60% chi phí gán nhãn",
      desc: "Tối ưu chi phí nhân sự, giảm tải công đoạn xử lý lặp lại nhờ quy trình bán tự động, tooling hiện đại và đội labeling chuyên nghiệp."
    },
    {
      img: img2,
      title: "Xử lý hàng triệu mẫu dữ liệu/tháng",
      desc: "Hỗ trợ nhiều định dạng: hình ảnh, video, âm thanh, text… với khả năng mở rộng linh hoạt theo nhu cầu dự án AI."
    },
    {
      img: img3,
      title: "Đảm bảo accuracy > 97% với QA 3 lớp",
      desc: "Quy trình kiểm duyệt đa tầng, SOP rõ ràng, chuyên gia kiểm định cuối — đảm bảo dữ liệu sạch, đồng nhất và sẵn sàng huấn luyện."
    },
    {
      img: img4,
      title: "Dễ tích hợp – Đồng bộ đa nền tảng",
      desc: "Kết nối trực tiếp với hệ thống của doanh nghiệp, hỗ trợ export đa định dạng, API đồng bộ theo thời gian thực."
    }
  ];

  const card1 = [
    {
      icon: <FaUserTie />,
      title: "Đội ngũ chuyên gia AI & Data 10+ năm",
      desc: "Kinh nghiệm triển khai dataset lớn cho nhiều bài toán: NLP, Computer Vision, OCR, Voice AI, hành vi người dùng…"
    },
    {
      icon: <FaChartLine />,
      title: "Thực chiến hàng chục dự án quy mô lớn",
      desc: "Từng xử lý bộ dữ liệu từ 50.000 đến 30 triệu mẫu cho các đối tác ngân hàng, thương mại điện tử, viễn thông, y tế."
    },
    {
      icon: <FaHandshake />,
      title: "Quy trình vận hành minh bạch – cam kết SLA",
      desc: "Báo cáo tiến độ real-time, chất lượng kiểm soát liên tục, cam kết accuracy theo chuẩn dự án."
    },
    {
      icon: <FaMedal />,
      title: "Công cụ labeling chuẩn quốc tế",
      desc: "Sử dụng Label Studio, CVAT, Roboflow và hệ thống nội bộ tối ưu hoá thao tác – tương đương các vendor lớn trên thị trường."
    },
    {
      icon: <FaMoneyBillWave />,
      title: "Chi phí tối ưu – linh hoạt theo khối lượng",
      desc: "Không phát sinh chi phí ẩn, tính theo mẫu/giờ – phù hợp cho cả startup lẫn doanh nghiệp lớn."
    },
  ];

  const industries = [
    {
      title: "Tài chính – Ngân hàng",
      desc: "Gán nhãn OCR, trích xuất giấy tờ, phát hiện gian lận, dữ liệu chatbot tài chính, phân loại giao dịch… giúp nâng độ chính xác mô hình AI.",
      color: "#EAF3FF",
    },
    {
      title: "Y tế – Chẩn đoán hình ảnh",
      desc: "Label dữ liệu X-ray, CT, MRI; phân đoạn bệnh lý; annotation vùng bất thường; chuẩn hóa báo cáo y khoa.",
      color: "#E6F8EE",
    },
    {
      title: "Thương mại điện tử",
      desc: "Phân loại sản phẩm, nhận diện hình ảnh, review sentiment, gán nhãn OCR hóa đơn — giúp tối ưu recommendation và search.",
      color: "#FFEFE3",
    },
    {
      title: "Giao thông – Xe tự hành",
      desc: "Bounding box phương tiện, phân đoạn đường, vật cản, tín hiệu giao thông – chuẩn cho mô hình thị giác máy.",
      color: "#FFE9ED",
    },
    {
      title: "An ninh – Giám sát",
      desc: "Label video, nhận diện hành vi bất thường, theo dõi đối tượng (tracking) phục vụ hệ thống giám sát thông minh.",
      color: "#E8F8F8",
    },
    {
      title: "Viễn thông",
      desc: "Xử lý dữ liệu giọng nói, transcript cuộc gọi, phân tích cảm xúc, nâng chất lượng mô hình Voicebot/Callbot.",
      color: "#F3E9FF",
    },
    {
      title: "Luật – Tài liệu",
      desc: "Gán nhãn văn bản pháp lý, phân loại hồ sơ, trích xuất thông tin quan trọng (NER) cho các hệ thống tra cứu pháp luật.",
      color: "#F3E9FF",
    },
  ];

  return (
    <div className={styles.title}>
      <h1>Dịch vụ Gán Nhãn Dữ Liệu AI (Data Labeling Service)</h1>
      <p>Dữ liệu sạch – chính xác – được chuẩn hoá cho mọi bài toán AI.</p>
      <p>Tối ưu chi phí, tăng tốc huấn luyện mô hình, đảm bảo chất lượng chuẩn quốc tế.</p>

      <div className={styles.omibotContainer}>
           <img src={img5} alt="Data labeling" className={styles.omibotImage}></img>
      </div>

      <div className={styles.title2}>
        <h1>Khi dữ liệu trở thành “điểm nghẽn”</h1>
        <h1>trong quá trình phát triển AI</h1>
      </div>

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

      <div className={styles.omibotSection}>
        <div className={styles.omibotHeader}>
          <h1>DATA LABELING</h1>
          <p>Xử lý đến hàng triệu mẫu dữ liệu / tháng</p>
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
          <h2>Không chỉ là dịch vụ gán nhãn</h2>
          <h3>Là đối tác xây dựng dữ liệu <span>chuyên sâu</span></h3>
          <p>
            Chúng tôi cung cấp giải pháp end-to-end: tư vấn dataset, xây pipeline, gán nhãn, QA, bảo mật và vận hành liên tục giúp doanh nghiệp tập trung vào mô hình AI.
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

      <section className={styles.wrapper2}>
        <div className={styles.header2}>
          <h2>Ứng dụng đa lĩnh vực – phù hợp mọi bài toán AI</h2>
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

      <section className={styles.contact}>
        <div className={styles.contactSection}>
          <h2>Nâng cấp dữ liệu – Tăng tốc dự án AI của bạn</h2>
          <p>Liên hệ ngay để được tư vấn bộ giải pháp Data Labeling tối ưu nhất!</p>
          <h2>Số điện thoại : 0342088618</h2>
        </div>
      </section>
    </div>
  );
}

export default Datalebling;
