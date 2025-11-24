import { motion } from "framer-motion";
import { PhoneCall } from "lucide-react";
import styles from "../../../styles/pages/AI_Callbot/OmiBotCard.module.css";

export default function OmiBotCard() {
  return (
    <motion.div
      className={styles.card}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      {/* Trending Badge */}
      <motion.div
        className={`${styles.badge} ${styles.trending}`}
        animate={{ rotate: [0, -5, 5, 0] }}
        transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
      >
        🔥 Trending
      </motion.div>

      {/* Trusted Badge */}
      <motion.div
        className={`${styles.badge} ${styles.trusted}`}
        animate={{ rotate: [0, 5, -5, 0] }}
        transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
      >
        ✅ Trusted
      </motion.div>

      {/* Icon */}
      <motion.div
        className={styles.iconWrapper}
        animate={{ rotate: [0, 10, -10, 0] }}
        transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
      >
        <PhoneCall className={styles.icon} size={48} />
      </motion.div>

      {/* Text */}
      <h3 className={styles.title}>CallBot AI</h3>
      <p className={styles.subtitle}>Đang xử lý cuộc gọi...</p>

      {/* Stats */}
      <div className={styles.stats}>
        <div className={styles.statBox}>
          <h4>1,247</h4>
          <p>Cuộc gọi/giờ</p>
        </div>
        <div className={styles.statBox}>
          <h4>30%</h4>
          <p>Doanh nghiệp tin dùng</p>
        </div>
      </div>

      {/* 3 Dots */}
      <div className={styles.dots}>
        <motion.span
          animate={{ y: [0, -5, 0] }}
          transition={{ repeat: Infinity, duration: 1 }}
        />
        <motion.span
          animate={{ y: [0, -5, 0] }}
          transition={{ repeat: Infinity, duration: 1, delay: 0.2 }}
        />
        <motion.span
          animate={{ y: [0, -5, 0] }}
          transition={{ repeat: Infinity, duration: 1, delay: 0.4 }}
        />
      </div>
    </motion.div>
  );
}
