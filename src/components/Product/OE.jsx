import React, { useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const OpenEnd = () => {
  const navigate = useNavigate();
  const videoRef = useRef(null);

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

    const t = setTimeout(playVideo, 100);
    return () => clearTimeout(t);
  }, []);

  /* ---------- MODELS ---------- */
  const models = [
    {
      name: "Super RS1",
      subtitle: "Rotor Spinning Machine",
      badge: "Rotor Spinning Technology",
      image: "../images/manufacture/super_rs1.webp",
      route: "/products/super-rs1",
      scale: 1,
      maxWidth: "100%",
      highlights: [
        "High-speed rotor spinning",
        "Stable yarn formation",
        "Proven industrial reliability",
      ],
    },
    {
      name: "Super RS2",
      subtitle: "Rotor Spinning Machine with DSDC",
      badge: "DSDC Technology",
      image: "/images/manufacture/super_rs2.png",
      route: "/products/super-rs2",
      scale: 1.32, // 🔥 STRONGER SIZE BOOST
      maxWidth: "112%", // 🔥 OPTICAL WIDTH BOOST
      highlights: [
        "Dual Side Dual Count processing",
        "Independent side controls",
        "Maximum production flexibility",
      ],
    },
  ];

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
        
          style={{
            width: "100%",
            maxHeight: "100vh",
            objectFit: "contain",
          }}
        >
          <source src="/images/videos/Super-rs2.mp4" type="video/mp4" />
        </video>
      </section>

      {/* INTRO */}
      <section
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "70px 20px 30px",
        }}
      >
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

        <h1
          style={{
            fontSize: "40px",
            fontWeight: "800",
            color: "#111827",
            margin: "0 0 10px",
          }}
        >
          Open End (Rotor Spinning Machines)
        </h1>

        <p
          style={{
            fontSize: "18px",
            color: "#6b7280",
            lineHeight: 1.6,
            maxWidth: "900px",
          }}
        >
          High-performance rotor spinning solutions engineered for productivity,
          flexibility, and consistent yarn quality across modern spinning mills.
        </p>
      </section>

      {/* MODEL CARDS */}
      <section
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "20px 20px 70px",
        }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
            gap: "28px",
          }}
        >
          {models.map((m) => (
            <div
              key={m.name}
              style={{
                backgroundColor: "#ffffff",
                borderRadius: "18px",
                boxShadow: "0 12px 34px rgba(0,0,0,0.12)",
                overflow: "hidden",
                display: "flex",
                flexDirection: "column",
              }}
            >
              {/* IMAGE CONTAINER */}
              <div
                style={{
                  height: "340px",
                  background:
                    "linear-gradient(180deg, #f9fafb 0%, #eef2ff 100%)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  padding: "22px",
                }}
              >
                <img
                  src={m.image}
                  alt={m.name}
                  style={{
                    maxWidth: m.maxWidth,
                    maxHeight: "100%",
                    objectFit: "contain",
                    transform: `scale(${m.scale})`,
                    transition: "transform 0.35s ease",
                  }}
                />
              </div>

              {/* CONTENT */}
              <div style={{ padding: "26px" }}>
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

                <p
                  style={{
                    color: "#6b7280",
                    margin: "0 0 14px",
                    fontSize: "16px",
                  }}
                >
                  {m.subtitle}
                </p>

                <ul
                  style={{
                    margin: "0 0 22px",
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
                  onClick={() => navigate(m.route)}
                  style={{
                    width: "100%",
                    backgroundColor: "#2563eb",
                    color: "white",
                    padding: "14px 16px",
                    borderRadius: "12px",
                    fontWeight: "700",
                    border: "none",
                    cursor: "pointer",
                    boxShadow: "0 6px 16px rgba(37,99,235,0.35)",
                  }}
                >
                  More about {m.name}
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default OpenEnd;
