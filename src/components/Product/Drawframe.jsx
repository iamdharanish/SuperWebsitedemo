import React, { useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const DrawFrame = () => {
  const navigate = useNavigate();

  /* ---------- VIDEO AUTOPLAY ---------- */
  const videoRef = useRef(null);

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

    const t = setTimeout(playVideo, 100);
    return () => clearTimeout(t);
  }, []);

  // Auto-Leveller Draw Frames
  const autoLevellerModels = [
    {
      name: "Super D1 NXT",
      subtitle: "Auto-Leveller Draw Frame",
      badge: "Auto-Leveller Technology",
      image: "/images/history/D1NXT.png",
      route: "/products/super-d1",
      highlights: [
        "High quality yarn preparation",
        "Auto-levelling control",
        "Modern PLC/servo system",
      ],
    },
    {
      name: "Super D2",
      subtitle: "Draw Frame",
      badge: "Performance Series",
      image: "../images/manufacture/d2.png",
      route: "/products/super-d2",
      highlights: ["Stable drafting", "Mill-friendly operation", "Built for productivity"],
    },
    {
      name: "Super D2 Duos",
      subtitle: "Draw Frame",
      badge: "Advanced Series",
      image: "../images/manufacture/d2_plus.webp",
      route: "/products/super-d2-plus",
      highlights: ["Enhanced control options", "Higher efficiency focus", "Premium build"],
    },
  ];

  // Non Auto-Leveller Draw Frames
  const nonAutoLevellerModels = [
    {
      name: "Super Prima 1",
      subtitle: "Non Auto-Leveller Draw Frame",
      badge: "Non Auto-Leveller",
      image: "../images/manufacture/sdl1000e.png",
      route: "/products/super-prima1",
      highlights: ["Simple operation", "Reliable drafting", "Easy maintenance"],
    },
    {
      name: "Super Prima 2",
      subtitle: "Non Auto-Leveller Draw Frame",
      badge: "Non Auto-Leveller",
      image: "../images/manufacture/super_prima2.webp",
      route: "/products/super-prima2",
      highlights: ["Productivity focused", "Stable sliver handling", "Strong build quality"],
    },
  ];

  // Change this to control image box height:
  // "16 / 9" (short), "4 / 3" (medium), "1 / 1" (square), "3 / 4" (tall/portrait)
  const CARD_IMAGE_ASPECT = "4 / 3"; // bigger than your old 62% padding-bottom

  const renderCards = (models) => (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
        gap: "24px",
      }}
    >
      {models.map((m) => (
        <div
          key={m.name}
          style={{
            backgroundColor: "white",
            borderRadius: "16px",
            boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
            overflow: "hidden",
            display: "flex",
            flexDirection: "column",
          }}
        >
          {/* Image (UPDATED) */}
          <div
            style={{
              position: "relative",
              width: "100%",
              aspectRatio: CARD_IMAGE_ASPECT, // uses CSS aspect-ratio [web:21]
              backgroundColor: "#ffffff",
            }}
          >
            <img
              src={m.image}
              alt={m.name}
              style={{
                position: "absolute",
                inset: 0,
                width: "100%",
                height: "100%",
                objectFit: "cover", // fills box; crops if needed [web:15]
                objectPosition: "center",
                display: "block",
              }}
            />
          </div>

          {/* Content */}
          <div style={{ padding: "22px" }}>
            <span
              style={{
                display: "inline-block",
                padding: "6px 14px",
                backgroundColor: "#eef2ff",
                color: "#4338ca",
                borderRadius: "999px",
                fontSize: "13px",
                fontWeight: "600",
                marginBottom: "12px",
              }}
            >
              {m.badge}
            </span>

            <h2
              style={{
                fontSize: "24px",
                fontWeight: "800",
                color: "#111827",
                margin: "0 0 6px",
              }}
            >
              {m.name}
            </h2>

            <p style={{ color: "#6b7280", margin: "0 0 14px", fontSize: "16px" }}>
              {m.subtitle}
            </p>

            <ul
              style={{
                margin: "0 0 18px",
                paddingLeft: "18px",
                color: "#4b5563",
                lineHeight: 1.7,
              }}
            >
              {m.highlights.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>

            <button
              type="button"
              onClick={() => navigate(m.route)}
              style={{
                width: "100%",
                backgroundColor: "#3b82f6",
                color: "white",
                padding: "12px 16px",
                borderRadius: "10px",
                fontWeight: "700",
                border: "none",
                cursor: "pointer",
                boxShadow: "0 4px 12px rgba(59,130,246,0.3)",
              }}
            >
              More about {m.name}
            </button>
          </div>
        </div>
      ))}
    </div>
  );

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
          <source src="/images/videos/Super-d2.mp4" type="video/mp4" />
        </video>
      </section>

      {/* Intro */}
      <section style={{ maxWidth: "1200px", margin: "0 auto", padding: "70px 20px 20px" }}>
        <span
          style={{
            display: "inline-block",
            padding: "6px 16px",
            backgroundColor: "#dbeafe",
            color: "#2563eb",
            borderRadius: "20px",
            fontSize: "14px",
            fontWeight: "600",
            marginBottom: "14px",
          }}
        >
          Product Category
        </span>

        <h1 style={{ fontSize: "40px", fontWeight: "bold", color: "#111827", margin: "0 0 10px" }}>
          Draw Frames
        </h1>

        <p
          style={{
            fontSize: "18px",
            color: "#6b7280",
            margin: 0,
            lineHeight: 1.6,
            maxWidth: "900px",
          }}
        >
          Explore our draw frame models built for consistent sliver quality, productivity, and modern
          mill requirements.
        </p>
      </section>

      {/* Non Auto-Leveller Section (FIRST) */}
      <section style={{ maxWidth: "1200px", margin: "0 auto", padding: "30px 20px 30px" }}>
        <h2 style={{ fontSize: "26px", fontWeight: "800", color: "#111827", margin: "0 0 8px" }}>
          Non Auto-Leveller Draw Frames
        </h2>
        <p style={{ color: "#6b7280", margin: "0 0 18px", fontSize: "16px", lineHeight: 1.6 }}>
          Robust and simple machines for stable drafting with easy operation.
        </p>

        {renderCards(nonAutoLevellerModels)}
      </section>

      {/* Auto-Leveller Section (SECOND) */}
      <section style={{ maxWidth: "1200px", margin: "0 auto", padding: "30px 20px 70px" }}>
        <h2 style={{ fontSize: "26px", fontWeight: "800", color: "#111827", margin: "0 0 8px" }}>
          Auto-Leveller Draw Frames
        </h2>
        <p style={{ color: "#6b7280", margin: "0 0 18px", fontSize: "16px", lineHeight: 1.6 }}>
          Advanced levelling control for consistent sliver and quality-focused mills.
        </p>

        {renderCards(autoLevellerModels)}
      </section>
    </div>
  );
};

export default DrawFrame;
