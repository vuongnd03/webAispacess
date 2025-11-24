import React, { useRef } from 'react';
import { motion, useInView, useMotionValue, useSpring, useTransform } from 'framer-motion';

/**
 * Component ScrollReveal với Framer Motion + Intersection Observer
 * @param {React.ReactNode} children - Nội dung cần áp dụng hiệu ứng
 * @param {string} effect - Loại hiệu ứng: 'fade', 'slide-up', 'blur', 'zoom', 'combined'
 * @param {number} delay - Delay (ms)
 * @param {number} duration - Thời gian (ms)
 * @param {number} distance - Khoảng cách slide (px)
 * @param {boolean} parallax - Bật parallax khi di chuyển chuột
 * @param {string} className - Class name bổ sung
 * @param {number} threshold - Ngưỡng hiển thị (0-1)
 * @param {boolean} once - Chỉ chạy một lần
 */
export default function ScrollReveal({
  children,
  effect = 'fade',
  delay = 0,
  duration = 1000,
  distance = 30,
  parallax = false,
  className = '',
  threshold = 0.1,
  once = true,
  ...props
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { 
    once, 
    amount: threshold,
    margin: '0px 0px -100px 0px'
  });

  // Parallax effect với mouse move (nhẹ nhàng) - chỉ hoạt động khi đã visible
  const parallaxX = useMotionValue(0);
  const parallaxY = useMotionValue(0);
  
  const springConfig = { 
    damping: 30, 
    stiffness: 150,
    mass: 0.8
  };
  
  const springX = useSpring(parallaxX, springConfig);
  const springY = useSpring(parallaxY, springConfig);
  
  // Transform cho parallax nhẹ (chỉ khi đã visible)
  const translateX = useTransform(springX, [-1, 1], [-8, 8]);
  const translateY = useTransform(springY, [-1, 1], [-8, 8]);

  const handleMouseMove = (e) => {
    if (!parallax || !ref.current || !isInView) return;
    
    const rect = ref.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    const moveX = (e.clientX - centerX) / (rect.width / 2);
    const moveY = (e.clientY - centerY) / (rect.height / 2);
    
    parallaxX.set(moveX);
    parallaxY.set(moveY);
  };

  const handleMouseLeave = () => {
    parallaxX.set(0);
    parallaxY.set(0);
  };

  // Luxury easing curve (cubic-bezier)
  const luxuryEase = [0.25, 0.1, 0.25, 1]; // Smooth luxury effect

  // Variants cho các hiệu ứng
  const variants = {
    fade: {
      hidden: { opacity: 0 },
      visible: {
        opacity: 1,
        transition: {
          duration: duration / 1000,
          delay: delay / 1000,
          ease: luxuryEase,
        },
      },
    },
    'slide-up': {
      hidden: { 
        opacity: 0, 
        y: distance,
      },
      visible: {
        opacity: 1,
        y: 0,
        transition: {
          duration: duration / 1000,
          delay: delay / 1000,
          ease: luxuryEase,
        },
      },
    },
    blur: {
      hidden: { 
        opacity: 0, 
        filter: 'blur(10px)',
      },
      visible: {
        opacity: 1,
        filter: 'blur(0px)',
        transition: {
          duration: duration / 1000,
          delay: delay / 1000,
          ease: luxuryEase,
        },
      },
    },
    zoom: {
      hidden: { 
        opacity: 0, 
        scale: 0.95, // Zoom-in rất nhỏ
      },
      visible: {
        opacity: 1,
        scale: 1,
        transition: {
          duration: duration / 1000,
          delay: delay / 1000,
          ease: luxuryEase,
        },
      },
    },
    combined: {
      hidden: { 
        opacity: 0, 
        y: distance,
        scale: 0.95,
        filter: 'blur(5px)',
      },
      visible: {
        opacity: 1,
        y: 0,
        scale: 1,
        filter: 'blur(0px)',
        transition: {
          duration: duration / 1000,
          delay: delay / 1000,
          ease: luxuryEase,
        },
      },
    },
  };

  // Kết hợp parallax với animation - sử dụng whileHover để không conflict với variants
  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
      variants={variants[effect] || variants.fade}
      className={className}
      onMouseMove={parallax && isInView ? handleMouseMove : undefined}
      onMouseLeave={parallax && isInView ? handleMouseLeave : undefined}
      {...props}
    >
      {parallax ? (
        <motion.div
          style={{
            x: translateX,
            y: translateY,
            width: '100%',
            height: '100%',
          }}
        >
          {children}
        </motion.div>
      ) : (
        children
      )}
    </motion.div>
  );
}
