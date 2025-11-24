import React from 'react';
import { useNavigate } from 'react-router-dom';
import telephoneIcon from '../../assets/icons/telephone(1).png';
import styles from '../../styles/common/TelephoneIcon.module.css';

const TelephoneIcon = () => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate('/contact');
  };

  return (
    <div className={styles.telephoneContainer} onClick={handleClick}>
      <img 
        src={telephoneIcon} 
        alt="Liên hệ" 
        className={styles.telephoneIcon}
      />
    </div>
  );
};

export default TelephoneIcon;

