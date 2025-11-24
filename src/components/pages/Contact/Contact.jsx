import React, { useState, useEffect } from 'react';
import ScrollReveal from '../../common/ScrollReveal';
import image from "../../../assets/images/anh.jpg";
import styles from '../../../styles/pages/Contact/Contact.module.css';

// Icon components (có thể thay bằng icon library)
const PhoneIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
  </svg>
);

const EmailIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
    <polyline points="22,6 12,13 2,6" />
  </svg>
);

const ClockIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="12" cy="12" r="10" />
    <polyline points="12,6 12,12 16,14" />
  </svg>
);

const ZaloIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
    {/* Speech bubble */}
    <path d="M12 2C6.48 2 2 6.48 2 12c0 1.54.36 2.98.97 4.29L1 23l6.71-1.97C9.02 21.64 10.46 22 12 22c5.52 0 10-4.48 10-10S17.52 2 12 2z" />
    {/* Lightning bolt */}
    <path d="M13 7l-4 6h3v4l4-6h-3V7z" fill="white" />
  </svg>
);

// Typing effect component
const TypingText = ({ text, speed = 50, delay = 0 }) => {
  const [displayedText, setDisplayedText] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsTyping(true);
      let currentIndex = 0;
      
      const typingInterval = setInterval(() => {
        if (currentIndex < text.length) {
          setDisplayedText(text.slice(0, currentIndex + 1));
          currentIndex++;
        } else {
          clearInterval(typingInterval);
          setIsTyping(false);
        }
      }, speed);

      return () => clearInterval(typingInterval);
    }, delay);

    return () => clearTimeout(timer);
  }, [text, speed, delay]);

  return (
    <span>
      {displayedText}
      {isTyping && <span className={styles.cursor}>|</span>}
    </span>
  );
};

export default function Contact() {
  const contactInfo = {
    name: "Nguyễn Đức Vượng",
    title: "Chuyên viên tư vấn giải pháp AI - RPA - CRM",
    hotline: "0342 088 618",
    email: "vuongnguyen251203@gmail.com",
    supportTime: "08:00 - 21:00 (Tất cả các ngày trong tuần)",
    zaloLink:"https://zalo.me/0342088618", 
  };

  // Ảnh cá nhân
  const profileImage = image;

  return (
    <div className={styles.contactPage}>
      <div className={styles.container}>
        {/* Title với typing effect */}
        <ScrollReveal effect="fade" delay={0} duration={800}>
          <h1 className={styles.title}>
            <TypingText 
              text="Tư vấn giải pháp AI, RPA và CRM  hiệu quả, tận tâm, tối ưu doanh nghiệp." 
              speed={30}
              delay={300}
            />
          </h1>
        </ScrollReveal>

        {/* Profile Section */}
        <ScrollReveal effect="zoom" delay={500} duration={1000}>
          <div className={styles.profileSection}>
            <div className={styles.profileImageWrapper}>
              <img 
                src={profileImage} 
                alt={contactInfo.name}
                className={styles.profileImage}
              />
            </div>
            
            <h2 className={styles.name}>{contactInfo.name}</h2>
            <p className={styles.titleText}>{contactInfo.title}</p>
          </div>
        </ScrollReveal>

        {/* Contact Information */}
        <ScrollReveal effect="slide-up" delay={800} duration={1000} distance={30}>
          <div className={styles.contactInfo}>
            <div className={styles.infoItem}>
              <div className={styles.infoLabel}>
                <PhoneIcon />
                <span>Hotline</span>
              </div>
              <div className={styles.infoValue}>{contactInfo.hotline}</div>
            </div>

            <div className={styles.divider}></div>

            <div className={styles.infoItem}>
              <div className={styles.infoLabel}>
                <EmailIcon />
                <span>Email</span>
              </div>
              <div className={styles.infoValue}>{contactInfo.email}</div>
            </div>

            <div className={styles.divider}></div>

            <div className={styles.infoItem}>
              <div className={styles.infoLabel}>
                <ClockIcon />
                <span>Thời gian hỗ trợ</span>
              </div>
              <div className={styles.infoValue}>{contactInfo.supportTime}</div>
            </div>
          </div>
        </ScrollReveal>

        {/* Zalo Button */}
        <ScrollReveal effect="fade" delay={1100} duration={800}>
          <a 
            href={contactInfo.zaloLink} 
            className={styles.zaloButton}
            target="_blank"
            rel="noopener noreferrer"
          >
            <ZaloIcon />
            <span>Kết nối qua Zalo</span>
          </a>
        </ScrollReveal>
      </div>
    </div>
  );
}

