import React, { useState } from 'react';
import { Navbar, Nav, Container, NavDropdown } from 'react-bootstrap';
import logo from '../../../assets/logo/logoaispacee.png';
import styles from '../../../styles/Header/Navbar.module.css';

const NavBar = () => {
  const [activePlatform, setActivePlatform] = useState('RPA');
  const [showDropdown, setShowDropdown] = useState(false);

  const platforms = [
    { key: 'RPA', name: 'Nền tảng RPA' },
    { key: 'AI', name: 'Nền tảng AI' },
  ];

  const products = {
    RPA: [
      { name: 'RPA hồ sơ công việc', link: '/Rpahcc' },
      { name: 'RPA Trong Nhà máy - Sản xuất', link: '/Rpa' },
      { name: 'RPA Tài chính - Ngân hàng', link: '/Rpa' },
    ],
    AI: [
      { name: 'HOTLINE AI', link: '/aicallbot' },
      { name: 'CALL QC', link: '/analystqc' },
      { name: 'CHATBOT AI', link: '/omicxai' },
      { name: 'DATA LABELING', link: '/datalabeling' },
    ],
  };

  const handleDropdownToggle = (isOpen) => {
    setShowDropdown(isOpen);
  };

  return (
    <Navbar expand="lg" bg="light" fixed="top" className={`${styles.navbar} shadow-sm`}>
      <Container>
        {/* Logo */}
        <Navbar.Brand href="/" className={styles.navbarBrand}>
          <img src={logo} alt="AISPACE Logo" height={40} />
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className={styles.centerNav}>
            <Nav.Link href="/" className={styles.navLink}>TRANG CHỦ</Nav.Link>
            <Nav.Link href="/Introduce" className={styles.navLink}>GIỚI THIỆU</Nav.Link>

            {/* ========== SẢN PHẨM ========== */}
            <NavDropdown
              title="SẢN PHẨM"
              id="products-dropdown"
              className={styles.customDropdown}
              show={showDropdown}
              onToggle={handleDropdownToggle}
              autoClose="outside" // ⬅️ chỉ đóng khi click ra ngoài
            >
              <div className={styles.dropdownMenu}>
                {/* Cột trái - nền tảng */}
                <div className={styles.platformList}>
                  {platforms.map((pf) => (
                    <button
                      key={pf.key}
                      className={`${styles.platformButton} ${activePlatform === pf.key ? styles.activePlatform : ''}`}
                      onClick={() => setActivePlatform(pf.key)}
                    >
                      {pf.name}
                    </button>
                  ))}
                </div>

                {/* Cột phải - sản phẩm con */}
                <div className={styles.productList}>
                  {products[activePlatform].map((item, index) => (
                    <a key={index} href={item.link}>
                      {item.name}
                    </a>
                  ))}
                </div>
              </div>
            </NavDropdown>

            {/* Các mục khác */}
          
            <Nav.Link href="/contact" className={styles.navLink}>LIÊN HỆ</Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default NavBar;
