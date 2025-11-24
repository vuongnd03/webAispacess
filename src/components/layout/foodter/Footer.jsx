import styles from "../../../styles/foodter/Footer.module.css";
import logo from '../../../assets/logo/logoaispacee.png';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        {/* Cột 1 - Logo & thông tin */}
        <div className={styles.col}>
          <img src={logo} alt="Logo" className={styles.logo} />
          <ul className={styles.info}>
            <li>
              <a href="/omicxai" className={styles.link} title="Xem trang OMICXAI" aria-label="Đi tới trang OMICXAI">
                📍 Địa chỉ: Số 79 ngõ 196 Hồ Tùng Mậu, Phường Phú Diễn, TP Hà Nội, Việt Nam
              </a>
            </li>
            <li>
              <a href="/omicxai" className={styles.link} title="Xem trang OMICXAI" aria-label="Đi tới trang OMICXAI">
                ☎ Hotline: 0342.088.618
              </a>
            </li>
            <li>
              <a href="/omicxai" className={styles.link} title="Xem trang OMICXAI" aria-label="Đi tới trang OMICXAI">
                ✉ Email: Aispace@gmail.com
              </a>
            </li>
          </ul>
        </div>

      
      
        {/* Cột 3 - Giải pháp CNTT */}
        <div className={styles.col}>
          <h3>GIẢI PHÁP CÔNG NGHỆ AI</h3>
          <ul>
            <li>
              <a href="/aicallbot" className={styles.link} title="Xem OMICXAI - AI BOT (OMIBOT)" aria-label="Đi tới OMICXAI - AI BOT (OMIBOT)">HOTLINE AI</a>
            </li>
            <li>
              <a href="/analystqc" className={styles.link} title="Xem OMICXAI - AI HOTLINE (BIVA)" aria-label="Đi tới OMICXAI - AI HOTLINE (BIVA)">CALL QC</a>
            </li>
            <li>
              <a href="/omicxai" className={styles.link} title="Xem OMICXAI - AI QC Agent (OMIQC)" aria-label="Đi tới OMICXAI - AI QC Agent (OMIQC)">CHATBOT AI</a>
            </li>
            <li>
              <a href="/datalabeling" className={styles.link} title="Xem OMICXAI - Chat bot" aria-label="Đi tới OMICXAI - Chat bot">DATA LABELING</a>
            </li>
          </ul>
        </div>

        {/* Cột 4 - GP viễn thông */}
        <div className={styles.col}>
          <h3>GIẢI PHÁP TỰ ĐỘNG HOÁ RPA</h3>
          <ul>
            <li>
              <a href="/Rpahcc" className={styles.link} title="Xem OMICXAI - RPA Chính quyền" aria-label="Đi tới OMICXAI - RPA Chính quyền">RPA HỒ SƠ CÔNG VIỆC</a>
            </li>
            <li>
              <a href="/Rpa" className={styles.link} title="Xem OMICXAI - RPA trong sản xuất" aria-label="Đi tới OMICXAI - RPA trong sản xuất">RPA TRONG NHÀ MÁY - SẢN XUẤT</a>
            </li>
           
            <li>
              <a href="/Rpa" className={styles.link} title="Xem OMICXAI - RPA trong tài chính bảo hiểm" aria-label="Đi tới OMICXAI - RPA trong tài chính bảo hiểm">RPA TRONG TÀI CHÍNH - NGÂN HÀNG</a>
            </li>
          </ul>
        </div>

        {/* Cột 4 - Giải pháp CNTT */}
       {/* <div className={styles.col}>
          <h3>DỊCH VỤ SỐ HOÁ</h3>
          <ul>
            <li>
              <a href="/omicxai" className={styles.link} title="Xem OMICXAI - Digital Stem Lecture" aria-label="Đi tới OMICXAI - Digital Stem Lecture">Digital Stem Lecture</a>
            </li>
          </ul>
        </div>*/} 

        {/* Cột 5 - Giới thiệu */}
        <div className={styles.col}>
          <h3>Giới thiệu</h3>
          <ul>
            <li>
              <a href="/Contact" className={styles.link} title="Xem OMICXAI - Liên hệ" aria-label="Đi tới OMICXAI - Liên hệ">Liên hệ</a>
            </li>
            <li>
              <a href="#" className={styles.link} title="Xem OMICXAI - Tin tức" aria-label="Đi tới OMICXAI - Tin tức">Tin tức</a>
            </li>
          </ul>
        </div>
      </div>

      {/* Bản quyền */}
      <div className={styles.copyright}>
        © Bản quyền thuộc về Công ty AI SPACE
      </div>
    </footer>
  );
}
