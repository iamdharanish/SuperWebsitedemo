import { useEffect, useState, useRef } from "react";

const CompanyHistory = () => {
  const [activeHash, setActiveHash] = useState(window.location.hash || "#1984");
  const [scrollProgress, setScrollProgress] = useState(0);
  const [timelineHeight, setTimelineHeight] = useState(0);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);
  const timelineRef = useRef(null);
  const scrollNodeRef = useRef(null);

  useEffect(() => {
    const handleHashChange = () => {
      setActiveHash(window.location.hash || "#1984");
    };

    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    window.addEventListener("hashchange", handleHashChange);
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("hashchange", handleHashChange);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  useEffect(() => {
    if (timelineRef.current) {
      setTimelineHeight(timelineRef.current.offsetHeight);
    }

    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrollPercent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      setScrollProgress(scrollPercent);

      if (timelineRef.current && scrollNodeRef.current) {
        const timelineTop = timelineRef.current.offsetTop;
        const timelineEnd = timelineTop + timelineHeight;
        const currentScroll = scrollTop;

        if (currentScroll >= timelineTop && currentScroll <= timelineEnd) {
          const nodePosition = currentScroll - timelineTop;
          scrollNodeRef.current.style.top = nodePosition + "px";
          scrollNodeRef.current.style.opacity = "1";
        } else if (currentScroll > timelineEnd) {
          scrollNodeRef.current.style.top = timelineHeight + "px";
          scrollNodeRef.current.style.opacity = "0.3";
        } else {
          scrollNodeRef.current.style.top = "0px";
          scrollNodeRef.current.style.opacity = "0";
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [timelineHeight]);

  const timelineData = [
    {
      hash: "1984",
      year: "1984",
      title: "Foundation",
      tagline: "The Beginning",
      image: "./images/history/timeline1.webp",
      description: "Established in 1984, Super Machine Works initially focused on spare parts manufacturing.",
    },
    {
      hash: "1990",
      year: "1990",
      title: "Drawframe",
      tagline: "Innovation Begins",
      image: "./images/history/timeline2.webp",
      description: "Super SD400 introduced - a dual-delivery machine capable of 400 MPM.",
    },
    {
      hash: "1992",
      year: "1992",
      title: "Comber & Lap Former",
      tagline: "Market Impact",
      image: "./images/history/timeline3.webp",
      description: "SUPER COMBER SC 250 created waves in Indian Textile Industry.",
    },
    {
      hash: "1996",
      year: "1996",
      title: "Ring Frame Revolution",
      tagline: "Scaling Up",
      image: "./images/history/timeline4.webp",
      description: "SUPER RING SPINNING MACHINE SR20/1 with 20000 spindle rpm.",
    },
    {
      hash: "2005",
      year: "2005",
      title: "Auto Leveler Era",
      tagline: "Smart Technology",
      image: "./images/history/timeline5.webp",
      description: "First Auto Leveler Drawframe SUPER ASD 600 with 600 MPM.",
    },
    {
      hash: "2016to2021",
      year: "2016-2021",
      title: "SUPER ASD 1000Z",
      tagline: "Next Generation",
      image: "./images/history/timeline6.webp",
      description: "Fully modified version with 1000 MPM mechanical speed.",
    },
    {
      hash: "2017to2021",
      year: "2017-2021",
      title: "Open End Spinning",
      tagline: "Spinning Technology",
      image: "./images/history/os480.webp",
      description: "SUPER OS 480 with 100,000 rotor RPM capacity.",
    },
    {
      hash: "2021to2024",
      year: "2021-2024",
      title: "SUPER D1",
      tagline: "Advanced Design",
      image: "./images/history/timeline9.webp",
      description: "A simple step Ahead.",
    },
    {
      hash: "2022topresent",
      year: "2022-present",
      title: "SUPER RS 1",
      tagline: "Enhanced Efficiency",
      image: "./images/history/timeline8.png",
      description: "Latest advancement with 100,000 rotor RPM capacity.",
    },
    {
      hash: "2024",
      year: "2024-present",
      title: "Super RS 2",
      tagline: "Rotor Spinning",
      image: "./images/history/timeline10.png",
      description: "Semi-Automatic Rotor Spinning Machine with advanced tech.",
    },
    {
      hash: "present",
      year: "2024-present",
      title: "Super Card SC1",
      tagline: "Carding Excellence",
      image: "./images/manufacture/super_card_sc1.webp",
      description: "Superior carding with 37 working rotary flats.",
    },
    {
      hash: "present",
      year: "2024-present",
      title: "Super D1 NXT",
      tagline: "Enhanced capabilities",
      image: "./images/history/D1NXT.png",
      description: "Fully upgraded Auto Leveler Drawframe with 1000 MPM.",
    },
    {
      hash: "present",
      year: "2024-present",
      title: "Super D2",
      tagline: "Spinning success",
      image: "./images/history/Superd2.png",
      description: "Superior Quality with Productivity.",
    },
    {
      hash: "present1",
      year: "2024-present",
      title: "Super D2 Duos",
      tagline: "Precision Technology",
      image: "./images/manufacture/d2_plus.webp",
      description: "Compact and Space saving independent Duos.",
    },
  ];

  const styles = {
    wrapper: {
      minHeight: "100vh",
      background: "#ffffff",
      paddingTop: "30px",
      paddingBottom: "30px",
      fontFamily: "'Inter', 'Segoe UI', sans-serif",
    },
    container: {
      maxWidth: "1300px",
      margin: "0 auto",
      padding: isMobile ? "0 15px" : "0 20px",
    },
    header: {
      textAlign: "center",
      marginBottom: isMobile ? "35px" : "50px",
    },
    title: {
      fontSize: isMobile ? "2.2rem" : "2.8rem",
      fontWeight: "900",
      color: "#0f172a",
      marginBottom: "8px",
      letterSpacing: "-0.5px",
    },
    subtitle: {
      fontSize: isMobile ? "0.95rem" : "1rem",
      color: "#64748b",
      fontWeight: "400",
    },
    timeline: {
      position: "relative",
      marginBottom: "50px",
    },
    centerLineContainer: {
      position: "absolute",
      left: isMobile ? "30px" : "50%",
      transform: isMobile ? "none" : "translateX(-50%)",
      top: "0",
      bottom: "0",
      width: isMobile ? "3px" : "2px",
      background: isMobile ? "linear-gradient(180deg, #0284c7 0%, #06b6d4 100%)" : "#e2e8f0",
      zIndex: "1",
    },
    centerLineFill: {
      position: "absolute",
      left: "0",
      top: "0",
      width: "100%",
      background: "linear-gradient(180deg, #0284c7 0%, #06b6d4 50%, #0284c7 100%)",
      transition: "height 0.1s linear",
      zIndex: "2",
    },
    scrollNode: {
      position: "absolute",
      left: isMobile ? "30px" : "50%",
      transform: "translateX(-50%)",
      width: isMobile ? "20px" : "24px",
      height: isMobile ? "20px" : "24px",
      background: "white",
      border: isMobile ? "4px solid #0284c7" : "4px solid #0284c7",
      borderRadius: "50%",
      boxShadow: isMobile 
        ? "0 0 0 8px rgba(2, 132, 199, 0.2), 0 4px 12px rgba(2, 132, 199, 0.3)"
        : "0 0 0 10px rgba(2, 132, 199, 0.15), 0 4px 12px rgba(2, 132, 199, 0.2)",
      zIndex: "15",
      transition: "opacity 0.3s ease",
      opacity: "0",
      top: "0",
      animation: isMobile ? "nodePulseMobile 2s ease-in-out infinite" : "nodePulse 2s ease-in-out infinite",
    },
    // Mobile-specific card layout
    mobileItem: {
      marginBottom: "40px",
      position: "relative",
      paddingLeft: "70px",
      display: "flex",
      flexDirection: "column",
      gap: "0",
    },
    mobileCard: {
      background: "white",
      borderRadius: "12px",
      overflow: "hidden",
      boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
      border: "1px solid #e2e8f0",
      transition: "all 0.3s ease",
    },
    mobileImageContainer: {
      width: "100%",
      height: "200px",
      overflow: "hidden",
      position: "relative",
      background: "#f1f5f9",
    },
    mobileImage: {
      width: "100%",
      height: "100%",
      objectFit: "cover",
      transition: "transform 0.5s ease",
    },
    mobileContent: {
      padding: "20px",
    },
    mobileNode: {
      position: "absolute",
      left: "30px",
      top: "100px",
      transform: "translateX(-50%)",
      width: "16px",
      height: "16px",
      background: "white",
      border: "3px solid #0284c7",
      borderRadius: "50%",
      boxShadow: "0 0 0 8px rgba(2,132,199,0.12)",
      zIndex: "10",
    },
    // Desktop layout
    item: {
      marginBottom: "60px",
      display: "flex",
      gap: "30px",
      alignItems: "stretch",
      position: "relative",
      zIndex: "3",
      flexDirection: "row",
    },
    itemOdd: {
      flexDirection: "row-reverse",
    },
    content: {
      flex: "1",
      background: "white",
      padding: "30px",
      borderRadius: "8px",
      border: "1px solid #e2e8f0",
      boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      transition: "all 0.3s ease",
      cursor: "pointer",
    },
    contentHover: {
      boxShadow: "0 8px 16px rgba(2, 132, 199, 0.12)",
      borderColor: "#0284c7",
    },
    image: {
      flex: "1",
      borderRadius: "8px",
      overflow: "hidden",
      background: "#f1f5f9",
      position: "relative",
      boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
    },
    img: {
      width: "100%",
      height: "100%",
      objectFit: "cover",
      display: "block",
      transition: "transform 0.5s ease",
    },
    overlay: {
      position: "absolute",
      inset: "0",
      background: "linear-gradient(135deg, rgba(2,132,199,0) 0%, rgba(2,132,199,0.05) 100%)",
      pointerEvents: "none",
    },
    node: {
      position: "absolute",
      left: "50%",
      top: "30px",
      transform: "translateX(-50%)",
      width: "16px",
      height: "16px",
      background: "white",
      border: "2px solid #0284c7",
      borderRadius: "50%",
      boxShadow: "0 0 0 6px rgba(2,132,199,0.08)",
      zIndex: "10",
    },
    yearBadge: {
      fontSize: isMobile ? "0.65rem" : "0.7rem",
      fontWeight: "800",
      color: "#0284c7",
      background: "#dbeafe",
      padding: "5px 12px",
      borderRadius: "4px",
      width: "fit-content",
      marginBottom: "10px",
      letterSpacing: "1px",
      textTransform: "uppercase",
    },
    itemTitle: {
      fontSize: isMobile ? "1.35rem" : "1.5rem",
      fontWeight: "900",
      color: "#0f172a",
      marginBottom: "6px",
      marginTop: "4px",
      lineHeight: "1.3",
    },
    itemTagline: {
      fontSize: isMobile ? "0.8rem" : "0.85rem",
      color: "#0284c7",
      fontWeight: "700",
      marginBottom: "12px",
      letterSpacing: "0.8px",
      textTransform: "uppercase",
    },
    divider: {
      width: "40px",
      height: "3px",
      background: "#0284c7",
      marginBottom: "14px",
      borderRadius: "2px",
    },
    itemDesc: {
      fontSize: isMobile ? "0.92rem" : "0.95rem",
      color: "#475569",
      lineHeight: "1.7",
      margin: "0",
    },
    scrollIndicator: {
      position: "fixed",
      top: "0",
      left: "0",
      right: "0",
      height: "4px",
      background: "linear-gradient(90deg, #0284c7 0%, #06b6d4 50%, #0284c7 100%)",
      width: `${scrollProgress}%`,
      zIndex: "100",
      transition: "width 0.1s linear",
      boxShadow: "0 2px 4px rgba(2, 132, 199, 0.3)",
    },
  };

  return (
    <div style={styles.wrapper}>
      <div style={styles.scrollIndicator}></div>

      <div style={styles.container}>
        {/* Header */}
        <div style={styles.header}>
          <h1 style={styles.title}>Company Timeline</h1>
          <p style={styles.subtitle}>40 Years of Innovation & Excellence</p>
        </div>

        {/* Timeline */}
        <div style={styles.timeline} ref={timelineRef}>
          <div style={styles.centerLineContainer}>
            {!isMobile && <div style={{ ...styles.centerLineFill, height: `${scrollProgress}%` }}></div>}
          </div>

          {/* Scroll Following Node */}
          <div ref={scrollNodeRef} style={styles.scrollNode}></div>

          {isMobile ? (
            // Mobile Layout - Card Style
            timelineData.map((item, idx) => (
              <div key={item.hash} style={styles.mobileItem}>
                <div style={styles.mobileNode}></div>
                
                <a href={`#${item.hash}`} style={{ textDecoration: "none" }}>
                  <div 
                    style={{
                      ...styles.mobileCard,
                      ...(activeHash === `#${item.hash}` ? { 
                        boxShadow: "0 8px 20px rgba(2, 132, 199, 0.15)",
                        borderColor: "#0284c7"
                      } : {})
                    }}
                    onTouchStart={(e) => {
                      e.currentTarget.style.transform = "scale(0.98)";
                    }}
                    onTouchEnd={(e) => {
                      e.currentTarget.style.transform = "scale(1)";
                    }}
                  >
                    {/* Image */}
                    <div style={styles.mobileImageContainer}>
                      <img
                        src={item.image}
                        alt={item.title}
                        style={styles.mobileImage}
                      />
                      <div style={styles.overlay}></div>
                    </div>
                    
                    {/* Content */}
                    <div style={styles.mobileContent}>
                      <div style={styles.yearBadge}>{item.year}</div>
                      <h3 style={styles.itemTitle}>{item.title}</h3>
                      <p style={styles.itemTagline}>{item.tagline}</p>
                      <div style={styles.divider}></div>
                      <p style={styles.itemDesc}>{item.description}</p>
                    </div>
                  </div>
                </a>
              </div>
            ))
          ) : (
            // Desktop Layout - Zigzag
            timelineData.map((item, idx) => (
              <div key={item.hash} style={{ ...styles.item, ...(idx % 2 === 1 ? styles.itemOdd : {}) }}>
                {/* Content */}
                <a href={`#${item.hash}`} style={{ flex: "1", textDecoration: "none" }}>
                  <div
                    style={{
                      ...styles.content,
                      ...(activeHash === `#${item.hash}` ? styles.contentHover : {}),
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.boxShadow = "0 8px 16px rgba(2, 132, 199, 0.12)";
                      e.currentTarget.style.borderColor = "#0284c7";
                      e.currentTarget.style.transform = "translateY(-2px)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.boxShadow = "0 2px 8px rgba(0,0,0,0.06)";
                      e.currentTarget.style.borderColor = "#e2e8f0";
                      e.currentTarget.style.transform = "translateY(0)";
                    }}
                  >
                    <div style={styles.yearBadge}>{item.year}</div>
                    <h3 style={styles.itemTitle}>{item.title}</h3>
                    <p style={styles.itemTagline}>{item.tagline}</p>
                    <div style={styles.divider}></div>
                    <p style={styles.itemDesc}>{item.description}</p>
                  </div>
                </a>

                {/* Image */}
                <div style={styles.image}>
                  <img
                    src={item.image}
                    alt={item.title}
                    style={styles.img}
                    onMouseEnter={(e) => (e.target.style.transform = "scale(1.05)")}
                    onMouseLeave={(e) => (e.target.style.transform = "scale(1)")}
                  />
                  <div style={styles.overlay}></div>
                </div>

                {/* Static Node */}
                <div style={styles.node}></div>
              </div>
            ))
          )}
        </div>
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap');

        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        html {
          scroll-behavior: smooth;
        }

        body {
          background: #ffffff;
        }

        a {
          text-decoration: none;
        }

        ::-webkit-scrollbar {
          width: 8px;
        }

        ::-webkit-scrollbar-track {
          background: #f1f5f9;
        }

        ::-webkit-scrollbar-thumb {
          background: #0284c7;
          border-radius: 4px;
        }

        ::-webkit-scrollbar-thumb:hover {
          background: #0369a1;
        }

        ::selection {
          background: #0284c7;
          color: white;
        }

        @keyframes nodePulse {
          0%, 100% {
            box-shadow: 0 0 0 10px rgba(2, 132, 199, 0.15), 0 4px 12px rgba(2, 132, 199, 0.2);
            transform: translate(-50%, 0) scale(1);
          }
          50% {
            box-shadow: 0 0 0 14px rgba(2, 132, 199, 0.2), 0 6px 16px rgba(2, 132, 199, 0.25);
            transform: translate(-50%, 0) scale(1.08);
          }
        }

        @keyframes nodePulseMobile {
          0%, 100% {
            box-shadow: 0 0 0 8px rgba(2, 132, 199, 0.2), 0 4px 12px rgba(2, 132, 199, 0.3);
            transform: translate(-50%, 0) scale(1);
          }
          50% {
            box-shadow: 0 0 0 12px rgba(2, 132, 199, 0.25), 0 6px 16px rgba(2, 132, 199, 0.35);
            transform: translate(-50%, 0) scale(1.1);
          }
        }
      `}</style>
    </div>
  );
};

export default CompanyHistory;