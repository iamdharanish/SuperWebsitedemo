import React, { useState, useEffect, useLayoutEffect } from "react";

const Event1 = () => {
  const images = [
    { id: 1, img: "/images/news1.png" },
    { id: 2, img: "/images/singapore/s1.png" },
    { id: 3, img: "/images/singapore/s2.png" },
    { id: 4, img: "/images/singapore/s3.png" },
    { id: 5, img: "/images/singapore/s4.png" },
    { id: 6, img: "/images/singapore/s5.png" },
    { id: 7, img: "/images/singapore/s6.png" },
    { id: 8, img: "/images/singapore/s7.png" },
    { id: 9, img: "/images/singapore/s8.png" },
    { id: 10, img: "/images/singapore/s9.png" },
  ];

  const [hovered, setHovered] = useState(null);
  const [windowWidth, setWindowWidth] = useState(
    typeof window !== "undefined" ? window.innerWidth : 1024
  );
  const [openSrc, setOpenSrc] = useState(null);

  useLayoutEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Responsive breakpoints
  const isMobile = windowWidth < 640;
  const isTablet = windowWidth >= 640 && windowWidth < 1024;
  const isDesktop = windowWidth >= 1024;
  const isTouch = isMobile || isTablet;

  // Grid columns based on screen size
  const getGridColumns = () => {
    if (isMobile) return "repeat(1, 1fr)"; // 1 column on mobile
    if (isTablet) return "repeat(2, 1fr)"; // 2 columns on tablet
    return "repeat(auto-fill, minmax(380px, 1fr))"; // Flexible columns on desktop
  };

  const styles = {
    page: {
      minHeight: "100vh",
      backgroundColor: "#f8fafc",
      padding: isMobile ? "16px" : isTablet ? "24px" : "48px 24px",
      fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
      position: "relative",
      overflow: "hidden",
    },

    bgAnimation: {
      position: "fixed",
      top: 0,
      left: 0,
      width: "100%",
      height: "100%",
      zIndex: 0,
      pointerEvents: "none",
      overflow: "hidden",
    },

    orb: (delay, duration, xStart, yStart, xEnd, yEnd, color, size) => ({
      position: "absolute",
      left: xStart,
      top: yStart,
      width: size,
      height: size,
      borderRadius: "50%",
      background: `radial-gradient(circle at 30% 30%, ${color}40, ${color}10)`,
      filter: "blur(40px)",
      opacity: 0.6,
      animation: `float${delay} ${duration}s ease-in-out infinite`,
      animationDelay: `${delay}s`,
    }),

    gridPattern: {
      position: "absolute",
      top: 0,
      left: 0,
      width: "100%",
      height: "100%",
      backgroundImage: `
        linear-gradient(rgba(148, 163, 184, 0.03) 1px, transparent 1px),
        linear-gradient(90deg, rgba(148, 163, 184, 0.03) 1px, transparent 1px)
      `,
      backgroundSize: "50px 50px",
      opacity: 0.5,
    },

    contentWrapper: {
      position: "relative",
      zIndex: 1,
    },

    container: {
      maxWidth: "1400px",
      margin: "0 auto",
      width: "100%",
    },

    header: {
      background: "rgba(255, 255, 255, 0.9)",
      backdropFilter: "blur(12px)",
      borderRadius: isMobile ? "12px" : "18px",
      padding: isMobile ? "20px" : isTablet ? "24px" : "32px",
      marginBottom: isMobile ? "20px" : "32px",
      border: "1px solid rgba(15, 23, 42, 0.08)",
      boxShadow: "0 4px 24px rgba(0, 0, 0, 0.06)",
    },

    title: {
      margin: 0,
      fontSize: isMobile ? "24px" : isTablet ? "32px" : "40px",
      fontWeight: 900,
      color: "#0f172a",
      lineHeight: 1.2,
      letterSpacing: "-0.02em",
    },

    subtitle: {
      marginTop: "12px",
      fontSize: isMobile ? "14px" : "16px",
      color: "#475569",
      lineHeight: 1.6,
      maxWidth: "900px",
    },

    grid: {
      display: "grid",
      gridTemplateColumns: getGridColumns(),
      gap: isMobile ? "16px" : isTablet ? "20px" : "28px",
      width: "100%",
    },

    card: (hover) => ({
      borderRadius: isMobile ? "12px" : "16px",
      overflow: "hidden",
      background: "#ffffff",
      border: hover
        ? "1px solid rgba(37, 99, 235, 0.4)"
        : "1px solid rgba(15, 23, 42, 0.08)",
      boxShadow: hover
        ? "0 20px 48px rgba(37, 99, 235, 0.15)"
        : "0 4px 16px rgba(0, 0, 0, 0.08)",
      transform: hover && !isTouch ? "translateY(-4px) scale(1.01)" : "none",
      transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
      cursor: "pointer",
      willChange: "transform",
    }),

    imageWrap: {
      width: "100%",
      aspectRatio: "16 / 10",
      background: "linear-gradient(135deg, #e5e7eb 0%, #f3f4f6 100%)",
      position: "relative",
      overflow: "hidden",
    },

    img: {
      width: "100%",
      height: "100%",
      objectFit: "cover",
      display: "block",
      transition: "transform 0.3s ease",
    },

    overlay: {
      position: "fixed",
      inset: 0,
      background: "rgba(0, 0, 0, 0.85)",
      backdropFilter: "blur(4px)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      zIndex: 9999,
      padding: isMobile ? "0" : "20px",
      animation: "fadeIn 0.2s ease",
    },

    modal: {
      width: isMobile ? "100%" : "min(1200px, 95vw)",
      height: isMobile ? "100%" : "min(85vh, 800px)",
      background: "#ffffff",
      borderRadius: isMobile ? "0" : "16px",
      overflow: "hidden",
      position: "relative",
      boxShadow: "0 25px 50px rgba(0, 0, 0, 0.5)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
    },

    zoomImg: {
      width: "100%",
      height: "100%",
      objectFit: "contain",
      background: "#f8fafc",
      padding: isMobile ? "50px 16px 16px" : "24px",
    },

    closeBtn: {
      position: "absolute",
      top: isMobile ? "12px" : "16px",
      right: isMobile ? "12px" : "16px",
      width: isMobile ? "40px" : "48px",
      height: isMobile ? "40px" : "48px",
      borderRadius: "50%",
      border: "none",
      background: "rgba(255, 255, 255, 0.95)",
      fontSize: isMobile ? "24px" : "28px",
      fontWeight: 700,
      cursor: "pointer",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      color: "#1e293b",
      boxShadow: "0 4px 12px rgba(0, 0, 0, 0.15)",
      transition: "all 0.2s ease",
      zIndex: 10,
      "&:hover": {
        background: "#ffffff",
        transform: "scale(1.05)",
      },
    },

    loadingPlaceholder: {
      width: "100%",
      height: "100%",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      color: "#94a3b8",
      fontSize: "14px",
    },
  };

  // Keyboard navigation for accessibility
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape" && openSrc) {
        setOpenSrc(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [openSrc]);

  // Prevent body scroll when modal is open
  useEffect(() => {
    if (openSrc) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [openSrc]);

  return (
    <>
      <style>
        {`
          @keyframes float0 {
            0%, 100% { transform: translate(0, 0) scale(1); }
            25% { transform: translate(30px, -40px) scale(1.1); }
            50% { transform: translate(-20px, -60px) scale(0.9); }
            75% { transform: translate(-40px, -30px) scale(1.05); }
          }
          
          @keyframes float1 {
            0%, 100% { transform: translate(0, 0) scale(1); }
            33% { transform: translate(-50px, 40px) scale(1.15); }
            66% { transform: translate(40px, 70px) scale(0.85); }
          }
          
          @keyframes float2 {
            0%, 100% { transform: translate(0, 0) scale(1); }
            25% { transform: translate(60px, 30px) scale(0.9); }
            50% { transform: translate(-30px, 80px) scale(1.2); }
            75% { transform: translate(20px, 50px) scale(0.95); }
          }
          
          @keyframes float3 {
            0%, 100% { transform: translate(0, 0) scale(1); }
            30% { transform: translate(-40px, -50px) scale(1.1); }
            60% { transform: translate(50px, -20px) scale(0.9); }
          }

          @keyframes float4 {
            0%, 100% { transform: translate(0, 0) scale(1); }
            40% { transform: translate(35px, 45px) scale(1.05); }
            80% { transform: translate(-45px, 25px) scale(0.95); }
          }
        `}
      </style>
      
      <div style={styles.page}>
        {/* Animated Background */}
        <div style={styles.bgAnimation}>
          <div style={styles.gridPattern} />
          
          {/* Floating gradient orbs */}
          <div style={styles.orb(0, 20, "10%", "20%", "30%", "80%", "#3b82f6", isMobile ? "250px" : "400px")} />
          <div style={styles.orb(1, 25, "70%", "10%", "50%", "70%", "#8b5cf6", isMobile ? "200px" : "350px")} />
          <div style={styles.orb(2, 22, "80%", "60%", "70%", "30%", "#06b6d4", isMobile ? "180px" : "300px")} />
          <div style={styles.orb(3, 28, "40%", "70%", "60%", "20%", "#10b981", isMobile ? "220px" : "380px")} />
          <div style={styles.orb(4, 24, "15%", "80%", "25%", "40%", "#f59e0b", isMobile ? "190px" : "320px")} />
        </div>

        {/* Content */}
        <div style={styles.contentWrapper}>
          <div style={styles.container}>
        <header style={styles.header}>
          <h1 style={styles.title}>Singapore Event</h1>
          <p style={styles.subtitle}>
            ITMA ASIA + CITME 2025 – Singapore Gallery
          </p>
        </header>

        <div style={styles.grid}>
          {images.map((item) => {
            const hover = !isTouch && hovered === item.id;
            return (
              <article
                key={item.id}
                style={styles.card(hover)}
                onMouseEnter={() => !isTouch && setHovered(item.id)}
                onMouseLeave={() => !isTouch && setHovered(null)}
                onClick={() => setOpenSrc(item.img)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setOpenSrc(item.img);
                  }
                }}
                aria-label={`View image ${item.id}`}
              >
                <div style={styles.imageWrap}>
                  <img
                    src={item.img}
                    alt={`Singapore Event ${item.id}`}
                    style={styles.img}
                    loading="lazy"
                  />
                </div>
              </article>
            );
          })}
        </div>
        </div>
      </div>
    </div>

      {openSrc && (
        <div
          style={styles.overlay}
          onClick={() => setOpenSrc(null)}
          role="dialog"
          aria-modal="true"
          aria-label="Image preview"
        >
          <div style={styles.modal} onClick={(e) => e.stopPropagation()}>
            <button
              style={styles.closeBtn}
              onClick={() => setOpenSrc(null)}
              aria-label="Close preview"
            >
              ×
            </button>
            <img
              src={openSrc}
              alt="Enlarged view"
              style={styles.zoomImg}
            />
          </div>
        </div>
      )}
    </>
  );
};

export default Event1;