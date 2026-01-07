import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const Groups = () => {
  const [hoveredCard, setHoveredCard] = useState(null);
  const [width, setWidth] = useState(window.innerWidth);

  useEffect(() => {
    const onResize = () => setWidth(window.innerWidth);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const isMobile = width < 768;
  const isTablet = width >= 768;
  const isDesktop = width >= 1024;

  /* ---------- LOGO ALIGNMENT SYSTEM ---------- */
  const LOGO_BOX_HEIGHT = isTablet ? "120px" : "105px";

  const companies = [
    {
      id: 1,
      title: "Super Textile Services",
      logo: "/images/stslogo.png",
      description:
        "Founded by Mr. A Thangavel, we provide genuine spares and service support for major textile spinning machinery manufacturers. We specialize in project consultancy and complete turnkey solutions.",
      linkTo: "/Super-textile-works",
      isExternal: false,
      features: ["Genuine Spares", "Service Support", "Turnkey Solutions"],
      boxColor: "#c1dbc4ff",
      accentColor: "#4f8f63",
      logoHeight: isTablet ? "150px" : "82px",
      logoMaxWidth: isTablet ? "620px" : "460px",
    },
    {
      id: 2,
      title: "Sudharsan Heavy Engineering",
      logo: "/images/sheilogo.png",
      description:
        "SHEI supports diversified engineering solutions including High Pressure Die Casting, Sheet Metal Fabrication, CNC/VMC machining, tooling, and global product engineering.",
      linkTo: "https://shei.co.in/",
      isExternal: true,
      features: ["Die Casting", "CNC / VMC", "Global Solutions"],
      boxColor: "#bdcbe0ff",
      accentColor: "#3a59af",
      logoHeight: isTablet ? "178px" : "98px",
      logoMaxWidth: isTablet ? "310px" : "220px",
    },
  ];

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#f9fafb",
        fontFamily: "'Inter', system-ui, sans-serif",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Grid Pattern Background (same theme as AboutSection)
          Using multiple linear-gradient() layers is standard CSS behavior. [web:42] */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `
            linear-gradient(rgba(30, 58, 138, 0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(30, 58, 138, 0.03) 1px, transparent 1px)
          `,
          backgroundSize: isMobile ? "30px 30px" : "40px 40px",
          pointerEvents: "none",
          zIndex: 0,
        }}
      />

      {/* Decorative Circle Accent (hidden on mobile) */}
      {!isMobile && (
        <div
          style={{
            position: "absolute",
            top: "90px",
            right: "5%",
            width: "320px",
            height: "320px",
            border: "2px solid rgba(37, 99, 235, 0.10)",
            borderRadius: "50%",
            pointerEvents: "none",
            zIndex: 0,
          }}
        >
          <div
            style={{
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              width: "220px",
              height: "220px",
              border: "2px solid rgba(37, 99, 235, 0.15)",
              borderRadius: "50%",
            }}
          />
        </div>
      )}

      {/* Content layer above background */}
      <div style={{ position: "relative", zIndex: 1 }}>
        {/* HERO */}
        <section
          style={{
            background: "linear-gradient(135deg,#3a59af,#2563EB)",
            padding: isTablet ? "100px 40px 80px" : "80px 20px 60px",
            textAlign: "center",
            color: "#fff",
          }}
        >
          <h1
            style={{
              fontSize: isTablet ? "56px" : "40px",
              fontWeight: 900,
              marginBottom: "20px",
            }}
          >
            Our Group Companies
          </h1>
          <p
            style={{
              fontSize: isTablet ? "18px" : "16px",
              maxWidth: "700px",
              margin: "0 auto",
              lineHeight: 1.7,
              opacity: 0.95,
            }}
          >
            Driving innovation across textile machinery and advanced engineering
          </p>
        </section>

        {/* CARDS */}
        <section
          style={{
            padding: "44px 18px",
            maxWidth: isDesktop ? "1200px" : "100%",
            margin: "0 auto",
          }}
        >
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr",
              gap: "24px",
              ...(isDesktop && { gridTemplateColumns: "repeat(2, 1fr)" }),
            }}
          >
            {companies.map((company) => (
              <div
                key={company.id}
                onMouseEnter={() => isDesktop && setHoveredCard(company.id)}
                onMouseLeave={() => isDesktop && setHoveredCard(null)}
                style={{
                  background: company.boxColor,
                  borderRadius: "18px",
                  padding: "28px",
                  display: "flex",
                  flexDirection: "column",
                  border: `2px solid ${
                    hoveredCard === company.id
                      ? company.accentColor
                      : "rgba(0,0,0,0.08)"
                  }`,
                  boxShadow:
                    hoveredCard === company.id
                      ? `0 14px 40px ${company.accentColor}40`
                      : "0 6px 20px rgba(0,0,0,0.08)",
                  transition: "all 0.3s ease",
                }}
              >
                {/* LOGO — SAME BASELINE */}
                <div
                  style={{
                    height: LOGO_BOX_HEIGHT,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    marginBottom: "24px",
                  }}
                >
                  <img
                    src={company.logo}
                    alt={company.title}
                    style={{
                      height: company.logoHeight,
                      maxWidth: company.logoMaxWidth,
                      width: "100%",
                      objectFit: "contain",
                    }}
                  />
                </div>

                <h3
                  style={{
                    fontSize: "22px",
                    fontWeight: 800,
                    marginBottom: "14px",
                    color: "#0f172a",
                  }}
                >
                  {company.title}
                </h3>

                <p
                  style={{
                    fontSize: "14.5px",
                    lineHeight: 1.7,
                    color: "#334155",
                    marginBottom: "20px",
                    flex: 1,
                  }}
                >
                  {company.description}
                </p>

                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: "8px",
                    marginBottom: "24px",
                  }}
                >
                  {company.features.map((feature, idx) => (
                    <span
                      key={idx}
                      style={{
                        background: "#fff",
                        borderRadius: "8px",
                        padding: "7px 12px",
                        fontSize: "12.5px",
                        fontWeight: 600,
                        border: `1px solid ${company.accentColor}40`,
                      }}
                    >
                      {feature}
                    </span>
                  ))}
                </div>

                {company.isExternal ? (
                  <a
                    href={company.linkTo}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ textDecoration: "none" }}
                  >
                    <button
                      style={{
                        width: "100%",
                        padding: "15px",
                        borderRadius: "10px",
                        border: `2px solid ${company.accentColor}`,
                        background: "#fff",
                        color: company.accentColor,
                        fontWeight: 700,
                        fontSize: "14px",
                        cursor: "pointer",
                      }}
                    >
                      Visit Official Site ↗
                    </button>
                  </a>
                ) : (
                  <Link to={company.linkTo} style={{ textDecoration: "none" }}>
                    <button
                      style={{
                        width: "100%",
                        padding: "15px",
                        borderRadius: "10px",
                        border: "none",
                        background: company.accentColor,
                        color: "#fff",
                        fontWeight: 700,
                        fontSize: "14px",
                        cursor: "pointer",
                      }}
                    >
                      Learn More →
                    </button>
                  </Link>
                )}
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default Groups;
