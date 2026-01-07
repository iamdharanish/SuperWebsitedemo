import { useState } from "react";

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    setSubmitted(true);
    alert("Thank you! Your message has been sent.");
    setFormData({
      name: "",
      email: "",
      phone: "",
      subject: "",
      message: "",
    });
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <div style={{ minHeight: "100vh", backgroundColor: "#f8fafc" }}>
      {/* Hero Banner */}
      <section
        style={{
          background: "linear-gradient(135deg, #3b82f6 0%, #6366f1 100%)",
          color: "white",
          padding: "clamp(40px, 10vw, 80px) 20px",
          textAlign: "center",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Animated Background Shapes */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            opacity: 0.3,
            zIndex: 0,
            pointerEvents: "none",
          }}
        >
          <div
            className="float-orb-1"
            style={{
              position: "absolute",
              width: "clamp(200px, 30vw, 400px)",
              height: "clamp(200px, 30vw, 400px)",
              borderRadius: "50%",
              background:
                "radial-gradient(circle, rgba(255,255,255,0.4) 0%, transparent 70%)",
              top: "-100px",
              left: "-100px",
            }}
          />
          <div
            className="float-orb-2"
            style={{
              position: "absolute",
              width: "clamp(150px, 25vw, 300px)",
              height: "clamp(150px, 25vw, 300px)",
              borderRadius: "50%",
              background:
                "radial-gradient(circle, rgba(255,255,255,0.3) 0%, transparent 70%)",
              bottom: "-50px",
              right: "-50px",
            }}
          />
          <div
            className="float-orb-3"
            style={{
              position: "absolute",
              width: "clamp(100px, 20vw, 200px)",
              height: "clamp(100px, 20vw, 200px)",
              borderRadius: "50%",
              background:
                "radial-gradient(circle, rgba(255,255,255,0.2) 0%, transparent 70%)",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
            }}
          />
        </div>

        <h1
          className="hero-title"
          style={{
            fontSize: "clamp(32px, 6vw, 48px)",
            fontWeight: "bold",
            margin: 0,
            position: "relative",
            zIndex: 1,
            display: "inline-block",
          }}
        >
          Contact Us
        </h1>

        <p
          className="hero-subtitle"
          style={{
            fontSize: "clamp(16px, 3vw, 20px)",
            marginTop: "16px",
            color: "#dbeafe",
            position: "relative",
            zIndex: 1,
            maxWidth: "600px",
            marginLeft: "auto",
            marginRight: "auto",
          }}
        >
          We'd love to hear from you. Get in touch with our team.
        </p>

        <div
          className="hero-line"
          style={{
            width: "80px",
            height: "4px",
            background: "white",
            margin: "24px auto 0",
            borderRadius: "2px",
            position: "relative",
            zIndex: 1,
          }}
        />

        <style>{`
          @keyframes float1 {
            0%, 100% { transform: translate(0, 0) scale(1); }
            33% { transform: translate(50px, -30px) scale(1.1); }
            66% { transform: translate(-30px, 50px) scale(0.9); }
          }
          @keyframes float2 {
            0%, 100% { transform: translate(0, 0) scale(1); }
            33% { transform: translate(-40px, 40px) scale(0.9); }
            66% { transform: translate(60px, -20px) scale(1.1); }
          }
          @keyframes float3 {
            0%, 100% { transform: translate(-50%, -50%) scale(1); }
            50% { transform: translate(-50%, -50%) scale(1.2); }
          }

          @keyframes fadeInUp {
            from { opacity: 0; transform: translateY(30px); }
            to { opacity: 1; transform: translateY(0); }
          }

          @keyframes glowPulse {
            0%, 100% {
              text-shadow: 0 0 10px rgba(255,255,255,0.5),
                           0 0 20px rgba(255,255,255,0.3),
                           0 0 30px rgba(255,255,255,0.1);
            }
            50% {
              text-shadow: 0 0 20px rgba(255,255,255,0.8),
                           0 0 30px rgba(255,255,255,0.5),
                           0 0 40px rgba(255,255,255,0.3);
            }
          }

          @keyframes lineExpand {
            from { width: 0; opacity: 0; }
            to { width: 80px; opacity: 1; }
          }

          @keyframes scaleBounceIn {
            0% { opacity: 0; transform: scale(0.5); }
            50% { transform: scale(1.05); }
            100% { opacity: 1; transform: scale(1); }
          }

          .float-orb-1 { animation: float1 20s ease-in-out infinite; }
          .float-orb-2 { animation: float2 15s ease-in-out infinite; }
          .float-orb-3 { animation: float3 18s ease-in-out infinite; }

          .hero-title {
            animation: scaleBounceIn 0.8s ease-out, glowPulse 3s ease-in-out 0.8s infinite;
          }

          .hero-subtitle { animation: fadeInUp 1s ease-out 0.3s backwards; }
          .hero-line { animation: lineExpand 0.8s ease-out 0.6s backwards; }

          @media (prefers-reduced-motion: reduce) {
            .float-orb-1, .float-orb-2, .float-orb-3,
            .hero-title, .hero-subtitle, .hero-line {
              animation: none;
            }
            .hero-title, .hero-subtitle, .hero-line {
              opacity: 1;
              transform: none;
            }
          }

          @media (max-width: 768px) {
            @keyframes float1 {
              0%, 100% { transform: translate(0, 0) scale(1); }
              50% { transform: translate(20px, -15px) scale(1.05); }
            }
            @keyframes float2 {
              0%, 100% { transform: translate(0, 0) scale(1); }
              50% { transform: translate(-20px, 15px) scale(0.95); }
            }
            .hero-title {
              animation: scaleBounceIn 0.6s ease-out, glowPulse 4s ease-in-out 0.6s infinite;
            }
          }
        `}</style>
      </section>

      {/* Main Content */}
      <section
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "clamp(30px, 5vw, 60px) 20px",
        }}
      >
        {/* Small Image Card - Expanding Horizon */}
        <div
          style={{
            maxWidth: "700px",
            margin: "0 auto 40px",
            backgroundColor: "white",
            borderRadius: "14px",
            border: "1px solid #e5e7eb",
            boxShadow: "0 8px 20px rgba(0,0,0,0.08)",
            padding: "14px",
            transition: "all 0.3s ease",
            cursor: "pointer",
          }}
          onMouseOver={(e) => {
            e.currentTarget.style.boxShadow = "0 12px 28px rgba(59, 130, 246, 0.15)";
            e.currentTarget.style.borderColor = "#3b82f6";
            e.currentTarget.style.transform = "translateY(-3px)";
          }}
          onMouseOut={(e) => {
            e.currentTarget.style.boxShadow = "0 8px 20px rgba(0,0,0,0.08)";
            e.currentTarget.style.borderColor = "#e5e7eb";
            e.currentTarget.style.transform = "translateY(0)";
          }}
        >
          <img
            src="/images/Over.png"
            alt="Expanding Horizon"
            style={{
              width: "100%",
              height: "auto",
              display: "block",
              borderRadius: "10px",
              objectFit: "cover",
            }}
          />
        </div>

        {/* Contact Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 300px), 1fr))",
            gap: "clamp(24px, 4vw, 40px)",
            alignItems: "start",
          }}
        >
          {/* Contact Info Card */}
          <div>
            <div
              style={{
                backgroundColor: "white",
                borderRadius: "16px",
                boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
                padding: "clamp(24px, 4vw, 32px)",
                marginBottom: "24px",
              }}
            >
              <h2
                style={{
                  fontSize: "clamp(22px, 4vw, 28px)",
                  fontWeight: "bold",
                  color: "#111827",
                  marginTop: 0,
                  marginBottom: "16px",
                }}
              >
                Let's get connected and grow together
              </h2>

              <p
                style={{
                  color: "#6b7280",
                  lineHeight: "1.6",
                  marginBottom: "32px",
                  fontSize: "clamp(14px, 2vw, 16px)",
                }}
              >
                For any information about our products or technical support, we're here to help you.
              </p>

              <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                {/* Location Card */}
                <div
                  style={{
                    backgroundColor: "#eff6ff",
                    borderRadius: "12px",
                    padding: "clamp(16px, 3vw, 20px)",
                    border: "2px solid transparent",
                    transition: "all 0.3s",
                  }}
                  onMouseOver={(e) => {
                    e.currentTarget.style.backgroundColor = "#dbeafe";
                    e.currentTarget.style.borderColor = "#3b82f6";
                  }}
                  onMouseOut={(e) => {
                    e.currentTarget.style.backgroundColor = "#eff6ff";
                    e.currentTarget.style.borderColor = "transparent";
                  }}
                >
                  <h3
                    style={{
                      fontSize: "clamp(15px, 2.5vw, 16px)",
                      fontWeight: "600",
                      color: "#111827",
                      marginTop: 0,
                      marginBottom: "8px",
                    }}
                  >
                    📍 Visit Our Office
                  </h3>
                  <p
                    style={{
                      color: "#4b5563",
                      fontSize: "clamp(13px, 2vw, 14px)",
                      margin: 0,
                      lineHeight: "1.5",
                    }}
                  >
                    100, Athipalayam Rd, Ramakrishnapuram,
                    <br />
                    Chinnavedampatti, Coimbatore,
                    <br />
                    Tamil Nadu 641049
                  </p>
                </div>

                {/* Sales Card */}
                <div
                  style={{
                    backgroundColor: "#eff6ff",
                    borderRadius: "12px",
                    padding: "clamp(16px, 3vw, 20px)",
                    border: "2px solid transparent",
                    transition: "all 0.3s",
                  }}
                  onMouseOver={(e) => {
                    e.currentTarget.style.backgroundColor = "#dbeafe";
                    e.currentTarget.style.borderColor = "#3b82f6";
                  }}
                  onMouseOut={(e) => {
                    e.currentTarget.style.backgroundColor = "#eff6ff";
                    e.currentTarget.style.borderColor = "transparent";
                  }}
                >
                  <h3
                    style={{
                      fontSize: "clamp(15px, 2.5vw, 16px)",
                      fontWeight: "600",
                      color: "#111827",
                      marginTop: 0,
                      marginBottom: "8px",
                    }}
                  >
                    📞 Sales Department
                  </h3>
                  <p
                    style={{
                      color: "#4b5563",
                      fontSize: "clamp(13px, 2vw, 14px)",
                      margin: 0,
                      lineHeight: "1.5",
                    }}
                  >
                    <a
                      href="tel:9942909629"
                      style={{
                        color: "#3b82f6",
                        textDecoration: "none",
                        fontWeight: "500",
                        wordBreak: "break-word",
                      }}
                    >
                      +91 99429 09629
                    </a>
                    <br />
                    <a
                      href="mailto:sales@supergroupcbe.com"
                      style={{
                        color: "#3b82f6",
                        textDecoration: "none",
                        fontWeight: "500",
                        wordBreak: "break-word",
                      }}
                    >
                      sales@supergroupcbe.com
                    </a>
                  </p>
                </div>

                {/* Support Card */}
                <div
                  style={{
                    backgroundColor: "#eff6ff",
                    borderRadius: "12px",
                    padding: "clamp(16px, 3vw, 20px)",
                    border: "2px solid transparent",
                    transition: "all 0.3s",
                  }}
                  onMouseOver={(e) => {
                    e.currentTarget.style.backgroundColor = "#dbeafe";
                    e.currentTarget.style.borderColor = "#3b82f6";
                  }}
                  onMouseOut={(e) => {
                    e.currentTarget.style.backgroundColor = "#eff6ff";
                    e.currentTarget.style.borderColor = "transparent";
                  }}
                >
                  <h3
                    style={{
                      fontSize: "clamp(15px, 2.5vw, 16px)",
                      fontWeight: "600",
                      color: "#111827",
                      marginTop: 0,
                      marginBottom: "8px",
                    }}
                  >
                    🛠️ Service & Support
                  </h3>
                  <p
                    style={{
                      color: "#4b5563",
                      fontSize: "clamp(13px, 2vw, 14px)",
                      margin: 0,
                      lineHeight: "1.5",
                    }}
                  >
                    <a
                      href="tel:9942909628"
                      style={{
                        color: "#3b82f6",
                        textDecoration: "none",
                        fontWeight: "500",
                        wordBreak: "break-word",
                      }}
                    >
                      +91 99429 09628
                    </a>
                    <br />
                    <a
                      href="mailto:spares@supergroupscbe.com"
                      style={{
                        color: "#3b82f6",
                        textDecoration: "none",
                        fontWeight: "500",
                        wordBreak: "break-word",
                      }}
                    >
                      spares@supergroupscbe.com
                    </a>
                  </p>
                </div>

                {/* General Inquiries Card */}
                <div
                  style={{
                    backgroundColor: "#eff6ff",
                    borderRadius: "12px",
                    padding: "clamp(16px, 3vw, 20px)",
                    border: "2px solid transparent",
                    transition: "all 0.3s",
                  }}
                  onMouseOver={(e) => {
                    e.currentTarget.style.backgroundColor = "#dbeafe";
                    e.currentTarget.style.borderColor = "#3b82f6";
                  }}
                  onMouseOut={(e) => {
                    e.currentTarget.style.backgroundColor = "#eff6ff";
                    e.currentTarget.style.borderColor = "transparent";
                  }}
                >
                  <h3
                    style={{
                      fontSize: "clamp(15px, 2.5vw, 16px)",
                      fontWeight: "600",
                      color: "#111827",
                      marginTop: 0,
                      marginBottom: "8px",
                    }}
                  >
                    ✉️ General Inquiries
                  </h3>
                  <p
                    style={{
                      color: "#4b5563",
                      fontSize: "clamp(13px, 2vw, 14px)",
                      margin: 0,
                      lineHeight: "1.5",
                    }}
                  >
                    <a
                      href="mailto:info@supergroupscbe.com"
                      style={{
                        color: "#3b82f6",
                        textDecoration: "none",
                        fontWeight: "500",
                        wordBreak: "break-word",
                      }}
                    >
                      info@supergroupscbe.com
                    </a>
                    <br />
                    We respond within 24 hours
                  </p>
                </div>
              </div>

              {/* Google Maps Button */}
              <a
                href="https://maps.google.com/?q=11.056621,76.982782"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: "inline-block",
                  width: "100%",
                  backgroundColor: "#3b82f6",
                  color: "white",
                  padding: "clamp(10px, 2vw, 12px) 24px",
                  borderRadius: "8px",
                  fontWeight: "600",
                  fontSize: "clamp(14px, 2.5vw, 16px)",
                  textDecoration: "none",
                  textAlign: "center",
                  marginTop: "24px",
                  boxShadow: "0 4px 12px rgba(59,130,246,0.3)",
                  transition: "all 0.3s",
                  boxSizing: "border-box",
                  cursor: "pointer",
                }}
                onMouseOver={(e) => {
                  e.target.style.backgroundColor = "#2563eb";
                  e.target.style.transform = "translateY(-2px)";
                  e.target.style.boxShadow = "0 6px 16px rgba(59,130,246,0.4)";
                }}
                onMouseOut={(e) => {
                  e.target.style.backgroundColor = "#3b82f6";
                  e.target.style.transform = "translateY(0)";
                  e.target.style.boxShadow = "0 4px 12px rgba(59,130,246,0.3)";
                }}
              >
                📍 View on Google Maps
              </a>
            </div>
          </div>

          {/* Contact Form Card */}
          <div>
            <div
              style={{
                backgroundColor: "white",
                borderRadius: "16px",
                boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
                padding: "clamp(24px, 4vw, 32px)",
              }}
            >
              <h2
                style={{
                  fontSize: "clamp(22px, 4vw, 28px)",
                  fontWeight: "bold",
                  color: "#111827",
                  marginTop: 0,
                  marginBottom: "8px",
                }}
              >
                Send Us a Message
              </h2>

              <p
                style={{
                  color: "#6b7280",
                  marginBottom: "32px",
                  fontSize: "clamp(14px, 2vw, 16px)",
                }}
              >
                Fill out the form below and we'll get back to you soon.
              </p>

              <form onSubmit={handleSubmit}>
                {/* Name Input */}
                <div style={{ marginBottom: "20px" }}>
                  <label
                    style={{
                      display: "block",
                      fontSize: "clamp(13px, 2vw, 14px)",
                      fontWeight: "600",
                      color: "#374151",
                      marginBottom: "8px",
                    }}
                  >
                    Full Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    style={{
                      width: "100%",
                      padding: "clamp(10px, 2vw, 12px) 16px",
                      borderRadius: "8px",
                      border: "2px solid #e5e7eb",
                      fontSize: "clamp(14px, 2.5vw, 16px)",
                      outline: "none",
                      transition: "border-color 0.3s",
                      boxSizing: "border-box",
                      fontFamily: "inherit",
                    }}
                    placeholder="John Doe"
                    onFocus={(e) => (e.target.style.borderColor = "#3b82f6")}
                    onBlur={(e) => (e.target.style.borderColor = "#e5e7eb")}
                  />
                </div>

                {/* Email Input */}
                <div style={{ marginBottom: "20px" }}>
                  <label
                    style={{
                      display: "block",
                      fontSize: "clamp(13px, 2vw, 14px)",
                      fontWeight: "600",
                      color: "#374151",
                      marginBottom: "8px",
                    }}
                  >
                    Email Address *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    style={{
                      width: "100%",
                      padding: "clamp(10px, 2vw, 12px) 16px",
                      borderRadius: "8px",
                      border: "2px solid #e5e7eb",
                      fontSize: "clamp(14px, 2.5vw, 16px)",
                      outline: "none",
                      transition: "border-color 0.3s",
                      boxSizing: "border-box",
                      fontFamily: "inherit",
                    }}
                    placeholder="john@example.com"
                    onFocus={(e) => (e.target.style.borderColor = "#3b82f6")}
                    onBlur={(e) => (e.target.style.borderColor = "#e5e7eb")}
                  />
                </div>

                {/* Phone Input */}
                <div style={{ marginBottom: "20px" }}>
                  <label
                    style={{
                      display: "block",
                      fontSize: "clamp(13px, 2vw, 14px)",
                      fontWeight: "600",
                      color: "#374151",
                      marginBottom: "8px",
                    }}
                  >
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    style={{
                      width: "100%",
                      padding: "clamp(10px, 2vw, 12px) 16px",
                      borderRadius: "8px",
                      border: "2px solid #e5e7eb",
                      fontSize: "clamp(14px, 2.5vw, 16px)",
                      outline: "none",
                      transition: "border-color 0.3s",
                      boxSizing: "border-box",
                      fontFamily: "inherit",
                    }}
                    placeholder="+91 98765 43210"
                    onFocus={(e) => (e.target.style.borderColor = "#3b82f6")}
                    onBlur={(e) => (e.target.style.borderColor = "#e5e7eb")}
                  />
                </div>

                {/* Subject Input */}
                <div style={{ marginBottom: "20px" }}>
                  <label
                    style={{
                      display: "block",
                      fontSize: "clamp(13px, 2vw, 14px)",
                      fontWeight: "600",
                      color: "#374151",
                      marginBottom: "8px",
                    }}
                  >
                    Subject *
                  </label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    style={{
                      width: "100%",
                      padding: "clamp(10px, 2vw, 12px) 16px",
                      borderRadius: "8px",
                      border: "2px solid #e5e7eb",
                      fontSize: "clamp(14px, 2.5vw, 16px)",
                      outline: "none",
                      transition: "border-color 0.3s",
                      boxSizing: "border-box",
                      fontFamily: "inherit",
                    }}
                    placeholder="How can we help?"
                    onFocus={(e) => (e.target.style.borderColor = "#3b82f6")}
                    onBlur={(e) => (e.target.style.borderColor = "#e5e7eb")}
                  />
                </div>

                {/* Message Textarea */}
                <div style={{ marginBottom: "24px" }}>
                  <label
                    style={{
                      display: "block",
                      fontSize: "clamp(13px, 2vw, 14px)",
                      fontWeight: "600",
                      color: "#374151",
                      marginBottom: "8px",
                    }}
                  >
                    Message *
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    style={{
                      width: "100%",
                      padding: "clamp(10px, 2vw, 12px) 16px",
                      borderRadius: "8px",
                      border: "2px solid #e5e7eb",
                      fontSize: "clamp(14px, 2.5vw, 16px)",
                      outline: "none",
                      transition: "border-color 0.3s",
                      fontFamily: "inherit",
                      resize: "vertical",
                      boxSizing: "border-box",
                    }}
                    placeholder="Tell us about your project..."
                    onFocus={(e) => (e.target.style.borderColor = "#3b82f6")}
                    onBlur={(e) => (e.target.style.borderColor = "#e5e7eb")}
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  style={{
                    width: "100%",
                    backgroundColor: submitted ? "#10b981" : "#3b82f6",
                    color: "white",
                    padding: "clamp(14px, 3vw, 16px) 32px",
                    borderRadius: "8px",
                    fontWeight: "600",
                    fontSize: "clamp(16px, 3vw, 18px)",
                    border: "none",
                    cursor: "pointer",
                    boxShadow: "0 4px 12px rgba(59,130,246,0.3)",
                    transition: "all 0.3s",
                    fontFamily: "inherit",
                  }}
                  onMouseOver={(e) => {
                    if (!submitted) {
                      e.target.style.backgroundColor = "#2563eb";
                      e.target.style.transform = "translateY(-2px)";
                      e.target.style.boxShadow = "0 6px 16px rgba(59,130,246,0.4)";
                    }
                  }}
                  onMouseOut={(e) => {
                    if (!submitted) {
                      e.target.style.backgroundColor = "#3b82f6";
                      e.target.style.transform = "translateY(0)";
                      e.target.style.boxShadow = "0 4px 12px rgba(59,130,246,0.3)";
                    }
                  }}
                >
                  {submitted ? "✓ Message Sent!" : "Send Message"}
                </button>

                {/* Security Message */}
                <p
                  style={{
                    color: "#6b7280",
                    fontSize: "clamp(12px, 2vw, 14px)",
                    textAlign: "center",
                    marginTop: "16px",
                    marginBottom: 0,
                  }}
                >
                  🔒 Your information is safe with us
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer Section */}
      <section
        style={{
          backgroundColor: "#111827",
          color: "white",
          textAlign: "center",
          padding: "40px 20px",
          marginTop: "60px",
        }}
      >
        <p style={{ margin: 0, fontSize: "14px", opacity: 0.8 }}>
          © 2025 Super Groups. All rights reserved.
        </p>
      </section>
    </div>
  );
};

export default ContactForm;