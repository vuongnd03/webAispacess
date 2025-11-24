import { useEffect, useRef, useState } from 'react';

/**
 * Hook scroll reveal cao cấp với nhiều hiệu ứng
 * @param {Object} options - Cấu hình hiệu ứng
 * @param {string} options.effect - Loại hiệu ứng: 'fade', 'slide-up', 'blur', 'zoom', 'combined'
 * @param {number} options.delay - Delay (ms) trước khi hiệu ứng bắt đầu
 * @param {number} options.duration - Thời gian hiệu ứng (ms)
 * @param {number} options.distance - Khoảng cách slide (px)
 * @param {number} options.threshold - Ngưỡng hiển thị (0-1)
 * @param {boolean} options.once - Chỉ chạy một lần
 * @param {boolean} options.parallax - Bật parallax khi di chuyển chuột
 */
export const useScrollReveal = (options = {}) => {
  const {
    effect = 'combined',
    delay = 0,
    duration = 1000,
    distance = 50,
    threshold = 0.6,
    once = true,
    parallax = false,
  } = options;

  const elementRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const [parallaxStyle, setParallaxStyle] = useState({});

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    // Intersection Observer cho scroll reveal
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            if (once) {
              observer.unobserve(element);
            }
          } else if (!once) {
            setIsVisible(false);
          }
        });
      },
      {
        threshold: threshold || 0.05,
        rootMargin: '0px 0px -50px 0px',
      }
    );

    observer.observe(element);

    return () => {
      observer.unobserve(element);
    };
  }, [threshold, once]);

  // Parallax effect riêng biệt, chỉ chạy khi đã visible
  useEffect(() => {
    const element = elementRef.current;
    if (!element || !parallax || !isVisible) return;

    let rafId = null;
    
    const handleMouseMove = (e) => {
      if (rafId) cancelAnimationFrame(rafId);
      
      rafId = requestAnimationFrame(() => {
        const rect = element.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        const moveX = (e.clientX - centerX) / 30;
        const moveY = (e.clientY - centerY) / 30;

        setParallaxStyle({
          '--parallax-x': `${moveX}px`,
          '--parallax-y': `${moveY}px`,
        });
      });
    };

    const handleMouseLeave = () => {
      if (rafId) cancelAnimationFrame(rafId);
      setParallaxStyle({
        '--parallax-x': '0px',
        '--parallax-y': '0px',
      });
    };

    element.addEventListener('mousemove', handleMouseMove, { passive: true });
    element.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      element.removeEventListener('mousemove', handleMouseMove);
      element.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [parallax, isVisible]);

  const combinedStyle = {
    '--reveal-delay': `${delay}ms`,
    '--reveal-duration': `${duration}ms`,
    '--reveal-distance': `${distance}px`,
    ...parallaxStyle,
  };

  return {
    ref: elementRef,
    isVisible,
    parallaxStyle,
    className: `scroll-reveal scroll-reveal-${effect} ${isVisible ? 'scroll-reveal-visible' : ''}`,
    style: combinedStyle,
  };
};

