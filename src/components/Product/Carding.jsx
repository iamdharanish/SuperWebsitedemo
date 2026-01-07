import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const SuperCardsc1 = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const videoRef = useRef(null);
  const [isMobile, setIsMobile] = useState(false);
  const navigate = useNavigate();

  /* ---------- RESPONSIVE ---------- */
  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth <= 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  /* ---------- VIDEO AUTOPLAY ---------- */
  useEffect(() => {
    if (!videoRef.current) return;

    const playVideo = async () => {
      try {
        videoRef.current.muted = true;
        videoRef.current.playsInline = true;
        await videoRef.current.play();
      } catch {
        const retry = () => videoRef.current?.play();
        document.addEventListener("click", retry, { once: true });
        document.addEventListener("touchstart", retry, { once: true });
      }
    };

    setTimeout(playVideo, 100);
  }, []);

  const images = [
    "/images/manufacture/super_card_sc1.webp",
    "/images/manufacture/super_card_sc1_internal.webp",
  ];

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % images.length);
  const prevSlide = () =>
    setCurrentSlide((prev) => (prev - 1 + images.length) % images.length);

  return (
    <div style={{ minHeight: "100vh", backgroundColor: "#f8fafc" }}>
      {/* VIDEO BANNER */}
      <section style={{ width: "100%", background: "#fff" }}>
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"

          style={{ width: "100%", maxHeight: "100vh", objectFit: "contain" }}
        >
          <source src="/images/videos/Super-sc1.mp4" type="video/mp4" />
        </video>
      </section>

      {/* PRODUCT OVERVIEW */}
      <section
        style={{ maxWidth: "1200px", margin: "0 auto", padding: "60px 20px" }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: isMobile ? "1fr" : "repeat(2,1fr)",
            gap: "40px",
            alignItems: "center",
          }}
        >
          {/* IMAGE SLIDER */}
          <div style={cardBox}>
            <div
              style={{
                position: "relative",
                paddingBottom: isMobile ? "75%" : "100%",
              }}
            >
              <img
                src={images[currentSlide]}
                alt="Super Card SC1"
                style={imgStyle}
              />

              <button onClick={prevSlide} style={navBtn("left")}>
                ‹
              </button>
              <button onClick={nextSlide} style={navBtn("right")}>
                ›
              </button>
            </div>

            <div style={dotsWrap}>
              {images.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentSlide(i)}
                  style={dot(i === currentSlide)}
                />
              ))}
            </div>
          </div>

          {/* PRODUCT DETAILS */}
          <div>
            <span style={badgeStyle}>Premium Carding Solution</span>

            <h2 style={titleStyle(isMobile)}>Super Card SC1</h2>

            <p style={subTitleStyle(isMobile)}>With Auto Leveller</p>

            <p style={descStyle}>
              SUPER CARD is engineered around globally proven carding concepts,
              delivering superior fibre control, cleaning efficiency, and
              consistent sliver quality.
            </p>

            {/* CONFIGURATION SELECTOR */}
            <div style={{ marginTop: "32px" }}>
              <h3 style={{ fontWeight: 600, marginBottom: "16px" }}>
                Choose Configuration
              </h3>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr",
                  gap: "16px",
                }}
              >
                {/* SINGLE LICKER-IN (BLUE BOX) */}
                <div
                  style={{ ...configCard, backgroundColor: "#dbeafe" }} // blue-100 [web:20]
                  onClick={() => navigate("/products/supercard-sc1")}
                >
                  <h4 style={configTitle}>Single Licker-in</h4>
                  <p style={configText}>
                    Optimised for standard fibre processing with high efficiency
                    and reduced power consumption.
                  </p>
                  <span style={configAction}>View Details →</span>
                </div>

                {/* TRIPLE LICKER-IN (GREEN BOX) */}
                <div
                  style={{ ...configCard, backgroundColor: "#dcfce7" }} // green-100 [web:20]
                  onClick={() => navigate("/products/Triplelickerin")}
                >
                  <h4 style={configTitle}>Triple Licker-in</h4>
                  <p style={configText}>
                    Advanced pre-opening and cleaning for superior trash
                    extraction at higher production rates.
                  </p>
                  <span style={configAction}>View Details →</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

/* ---------- STYLES ---------- */

const cardBox = {
  background: "#fff",
  borderRadius: "16px",
  boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
  overflow: "hidden",
};

const imgStyle = {
  position: "absolute",
  width: "100%",
  height: "100%",
  objectFit: "cover",
};

const navBtn = (side) => ({
  position: "absolute",
  top: "50%",
  [side]: "14px",
  transform: "translateY(-50%)",
  width: "40px",
  height: "40px",
  borderRadius: "50%",
  border: "none",
  cursor: "pointer",
  background: "rgba(255,255,255,0.9)",
  fontSize: "20px",
});

const dotsWrap = {
  display: "flex",
  justifyContent: "center",
  gap: "8px",
  padding: "14px",
  background: "#f9fafb",
};

const dot = (active) => ({
  width: active ? "32px" : "8px",
  height: "8px",
  borderRadius: "4px",
  border: "none",
  cursor: "pointer",
  background: active ? "#3b82f6" : "#d1d5db",
});

const badgeStyle = {
  padding: "6px 16px",
  background: "#dbeafe",
  color: "#2563eb",
  borderRadius: "20px",
  fontSize: "14px",
  fontWeight: 600,
};

const titleStyle = (mobile) => ({
  fontSize: mobile ? "26px" : "36px",
  fontWeight: "bold",
  margin: "12px 0",
});

const subTitleStyle = (mobile) => ({
  fontSize: mobile ? "16px" : "20px",
  color: "#6b7280",
  marginBottom: "16px",
});

const descStyle = {
  color: "#4b5563",
  lineHeight: 1.6,
};

const configCard = {
  border: "1px solid #e5e7eb",
  borderRadius: "14px",
  padding: "20px",
  cursor: "pointer",
  background: "#ffffff",
  transition: "all 0.25s ease",
  boxShadow: "0 4px 16px rgba(0,0,0,0.06)",
};

const configTitle = {
  fontSize: "18px",
  fontWeight: 600,
  marginBottom: "8px",
};

const configText = {
  color: "#4b5563",
  fontSize: "14px",
  lineHeight: 1.5,
};

const configAction = {
  display: "inline-block",
  marginTop: "12px",
  color: "#2563eb",
  fontWeight: 600,
};

export default SuperCardsc1;
