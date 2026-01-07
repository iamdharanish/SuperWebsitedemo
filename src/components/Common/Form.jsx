import { useEffect, useState } from "react";

const ContactForm = ({ contact = true }) => {
  const [values, setValues] = useState({
    name: "",
    company: "",
    phone: "",
    city: "",
    productname: "",
    email: "",
    message: "",
  });

  const [errors, setErrors] = useState({});
  const [showAlert, setShowAlert] = useState(false);
  const [alertType, setAlertType] = useState("danger");
  const [alertMessage, setAlertMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  // For same background theme (grid pattern + circle accent)
  const [width, setWidth] = useState(
    typeof window !== "undefined" ? window.innerWidth : 1024
  );

  useEffect(() => {
    const onResize = () => setWidth(window.innerWidth);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const isMobile = width < 768;

  const handleInput = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const validateForm = () => {
    const newErrors = {};
    if (!values.name.trim()) newErrors.name = "Name is required";
    if (!values.company.trim()) newErrors.company = "Company name is required";

    if (!values.phone.trim()) {
      newErrors.phone = "Phone number is required";
    } else if (
      !/^[\d\s\-\+\(\)]+$/.test(values.phone) ||
      values.phone.replace(/\D/g, "").length < 10
    ) {
      newErrors.phone = "Enter a valid phone number";
    }

    if (!values.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
      newErrors.email = "Enter a valid email";
    }

    if (!values.message.trim()) {
      newErrors.message = "Message is required";
    } else if (values.message.trim().length < 10) {
      newErrors.message = "Message must be at least 10 characters";
    }

    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validateForm();

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      setAlertType("danger");
      setAlertMessage("Please fill in all required fields correctly");
      setShowAlert(true);
      return;
    }

    setIsLoading(true);

    setTimeout(() => {
      console.log("Form submitted:", values);
      setAlertMessage("Thank you! We'll contact you soon.");
      setAlertType("success");
      setShowAlert(true);

      setValues({
        name: "",
        company: "",
        phone: "",
        city: "",
        productname: "",
        email: "",
        message: "",
      });

      setIsLoading(false);
      setTimeout(() => setShowAlert(false), 4000);
    }, 1000);
  };

  const productOptions = [
    { value: "offer requested for super card sc1", label: "Super Card SC1" },
    { value: "offer requested for super prima sd1000e", label: "Super Prima SD1000E" },
    { value: "offer requested for super prima sdl1000e", label: "Super Prima SDL1000E" },
    { value: "offer requested for super d1", label: "Super D1" },
    { value: "offer requested for super d2", label: "Super D2" },
    { value: "offer requested for super prima2", label: "Super Prima 2" },
    { value: "offer requested for super d2 plus", label: "Super D2 Plus" },
    { value: "offer requested for super rs1", label: "Super RS1" },
    { value: "offer requested for super rs2", label: "Super RS2" },
    {
      value: "offer requested for complete recycle process line",
      label: "Complete Recycle Process Line",
    },
  ];

  return (
    <div
      style={{
        minHeight: "100vh",
        width: "100vw",
        background: "#f9fafb",
        padding: "clamp(20px, 4vw, 40px) 0",
        margin: 0,
        fontFamily: "system-ui, -apple-system, sans-serif",
        boxSizing: "border-box",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        position: "relative",
        overflow: "hidden",

        // Your full-bleed trick
        left: "50%",
        right: "50%",
        marginLeft: "-50vw",
        marginRight: "-50vw",
      }}
    >
      {/* Same BG UI: Grid Pattern (2 linear-gradient layers) [web:21] */}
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

      {/* Same BG UI: Circle Accent (hide on mobile) */}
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

      {/* Content layer */}
      <div
        style={{
          position: "relative",
          zIndex: 1,
          width: "100%",
          maxWidth: "100%",
          padding: "0 clamp(16px, 5vw, 5%)",
          boxSizing: "border-box",
          display: "flex",
          flexDirection: "column",
          gap: "clamp(20px, 4vw, 32px)",
        }}
      >
        {contact && (
          <div
            style={{
              textAlign: "center",
              paddingBottom: "clamp(8px, 2vw, 16px)",
            }}
          >
            <h1
              style={{
                fontSize: "clamp(1.75rem, 4vw, 3.5rem)",
                fontWeight: "700",
                color: "#1f2937",
                lineHeight: "1.2",
                margin: "0 0 clamp(8px, 2vw, 16px) 0",
              }}
            >
              Let's Get Connected and Grow Together
            </h1>
            <p
              style={{
                fontSize: "clamp(14px, 1.8vw, 20px)",
                color: "#6b7280",
                lineHeight: "1.6",
                margin: 0,
              }}
            >
              Fill in a few details and we'll get in touch as soon as possible.
            </p>
          </div>
        )}

        <div
          style={{
            width: "100%",
            background: "#ffffff",
            borderRadius: "clamp(12px, 2vw, 20px)",
            padding: "clamp(20px, 4vw, 48px)",
            boxShadow: "0 10px 40px rgba(0, 0, 0, 0.1)",
            boxSizing: "border-box",
            display: "flex",
            flexDirection: "column",
            gap: "clamp(16px, 3vw, 24px)",
          }}
        >
          {showAlert && (
            <div
              style={{
                padding:
                  "clamp(12px, 2vw, 16px) clamp(14px, 2.5vw, 20px)",
                borderRadius: "clamp(6px, 1.5vw, 10px)",
                backgroundColor: alertType === "success" ? "#d1fae5" : "#fee2e2",
                color: alertType === "success" ? "#065f46" : "#991b1b",
                fontSize: "clamp(13px, 1.5vw, 15px)",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                boxSizing: "border-box",
              }}
            >
              <span>{alertMessage}</span>
              <button
                onClick={() => setShowAlert(false)}
                style={{
                  background: "none",
                  border: "none",
                  fontSize: "clamp(20px, 3vw, 24px)",
                  cursor: "pointer",
                  color: "inherit",
                  padding: "0 clamp(4px, 1vw, 8px)",
                  lineHeight: 1,
                }}
              >
                ×
              </button>
            </div>
          )}

          <form
            onSubmit={handleSubmit}
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit, minmax(min(250px, 100%), 1fr))",
              gap: "clamp(16px, 3vw, 24px)",
            }}
          >
            {/* Name */}
            <div>
              <label
                style={{
                  display: "block",
                  fontSize: "clamp(13px, 1.5vw, 15px)",
                  fontWeight: "600",
                  color: "#374151",
                  paddingBottom: "clamp(4px, 1vw, 8px)",
                }}
              >
                Name <span style={{ color: "#ef4444" }}>*</span>
              </label>
              <input
                type="text"
                name="name"
                value={values.name}
                onChange={handleInput}
                placeholder="Your full name"
                style={{
                  width: "100%",
                  padding: "clamp(10px, 2vw, 14px)",
                  border: errors.name ? "2px solid #ef4444" : "1px solid #d1d5db",
                  borderRadius: "clamp(6px, 1.5vw, 10px)",
                  fontSize: "clamp(14px, 1.5vw, 15px)",
                  outline: "none",
                  boxSizing: "border-box",
                  transition: "border-color 0.2s",
                }}
                onFocus={(e) => {
                  if (!errors.name) e.target.style.borderColor = "#6366f1";
                }}
                onBlur={(e) => {
                  if (!errors.name) e.target.style.borderColor = "#d1d5db";
                }}
              />
              {errors.name && (
                <span
                  style={{
                    fontSize: "clamp(11px, 1.3vw, 13px)",
                    color: "#ef4444",
                    display: "block",
                    paddingTop: "clamp(3px, 0.8vw, 6px)",
                  }}
                >
                  {errors.name}
                </span>
              )}
            </div>

            {/* Company */}
            <div>
              <label
                style={{
                  display: "block",
                  fontSize: "clamp(13px, 1.5vw, 15px)",
                  fontWeight: "600",
                  color: "#374151",
                  paddingBottom: "clamp(4px, 1vw, 8px)",
                }}
              >
                Company <span style={{ color: "#ef4444" }}>*</span>
              </label>
              <input
                type="text"
                name="company"
                value={values.company}
                onChange={handleInput}
                placeholder="Your company name"
                style={{
                  width: "100%",
                  padding: "clamp(10px, 2vw, 14px)",
                  border: errors.company
                    ? "2px solid #ef4444"
                    : "1px solid #d1d5db",
                  borderRadius: "clamp(6px, 1.5vw, 10px)",
                  fontSize: "clamp(14px, 1.5vw, 15px)",
                  outline: "none",
                  boxSizing: "border-box",
                  transition: "border-color 0.2s",
                }}
                onFocus={(e) => {
                  if (!errors.company) e.target.style.borderColor = "#6366f1";
                }}
                onBlur={(e) => {
                  if (!errors.company) e.target.style.borderColor = "#d1d5db";
                }}
              />
              {errors.company && (
                <span
                  style={{
                    fontSize: "clamp(11px, 1.3vw, 13px)",
                    color: "#ef4444",
                    display: "block",
                    paddingTop: "clamp(3px, 0.8vw, 6px)",
                  }}
                >
                  {errors.company}
                </span>
              )}
            </div>

            {/* Phone */}
            <div>
              <label
                style={{
                  display: "block",
                  fontSize: "clamp(13px, 1.5vw, 15px)",
                  fontWeight: "600",
                  color: "#374151",
                  paddingBottom: "clamp(4px, 1vw, 8px)",
                }}
              >
                Phone Number <span style={{ color: "#ef4444" }}>*</span>
              </label>
              <input
                type="tel"
                name="phone"
                value={values.phone}
                onChange={handleInput}
                placeholder="+91 XXXXX XXXXX"
                style={{
                  width: "100%",
                  padding: "clamp(10px, 2vw, 14px)",
                  border: errors.phone ? "2px solid #ef4444" : "1px solid #d1d5db",
                  borderRadius: "clamp(6px, 1.5vw, 10px)",
                  fontSize: "clamp(14px, 1.5vw, 15px)",
                  outline: "none",
                  boxSizing: "border-box",
                  transition: "border-color 0.2s",
                }}
                onFocus={(e) => {
                  if (!errors.phone) e.target.style.borderColor = "#6366f1";
                }}
                onBlur={(e) => {
                  if (!errors.phone) e.target.style.borderColor = "#d1d5db";
                }}
              />
              {errors.phone && (
                <span
                  style={{
                    fontSize: "clamp(11px, 1.3vw, 13px)",
                    color: "#ef4444",
                    display: "block",
                    paddingTop: "clamp(3px, 0.8vw, 6px)",
                  }}
                >
                  {errors.phone}
                </span>
              )}
            </div>

            {/* City */}
            <div>
              <label
                style={{
                  display: "block",
                  fontSize: "clamp(13px, 1.5vw, 15px)",
                  fontWeight: "600",
                  color: "#374151",
                  paddingBottom: "clamp(4px, 1vw, 8px)",
                }}
              >
                City
              </label>
              <input
                type="text"
                name="city"
                value={values.city}
                onChange={handleInput}
                placeholder="Your city"
                style={{
                  width: "100%",
                  padding: "clamp(10px, 2vw, 14px)",
                  border: "1px solid #d1d5db",
                  borderRadius: "clamp(6px, 1.5vw, 10px)",
                  fontSize: "clamp(14px, 1.5vw, 15px)",
                  outline: "none",
                  boxSizing: "border-box",
                  transition: "border-color 0.2s",
                }}
                onFocus={(e) => (e.target.style.borderColor = "#6366f1")}
                onBlur={(e) => (e.target.style.borderColor = "#d1d5db")}
              />
            </div>

            {/* Product */}
            <div>
              <label
                style={{
                  display: "block",
                  fontSize: "clamp(13px, 1.5vw, 15px)",
                  fontWeight: "600",
                  color: "#374151",
                  paddingBottom: "clamp(4px, 1vw, 8px)",
                }}
              >
                Product Enquiry
              </label>
              <select
                name="productname"
                value={values.productname}
                onChange={handleInput}
                style={{
                  width: "100%",
                  padding: "clamp(10px, 2vw, 14px)",
                  border: "1px solid #d1d5db",
                  borderRadius: "clamp(6px, 1.5vw, 10px)",
                  fontSize: "clamp(14px, 1.5vw, 15px)",
                  outline: "none",
                  cursor: "pointer",
                  boxSizing: "border-box",
                  backgroundColor: "#ffffff",
                  transition: "border-color 0.2s",
                }}
                onFocus={(e) => (e.target.style.borderColor = "#6366f1")}
                onBlur={(e) => (e.target.style.borderColor = "#d1d5db")}
              >
                <option value="">Choose Product</option>
                {productOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Email */}
            <div>
              <label
                style={{
                  display: "block",
                  fontSize: "clamp(13px, 1.5vw, 15px)",
                  fontWeight: "600",
                  color: "#374151",
                  paddingBottom: "clamp(4px, 1vw, 8px)",
                }}
              >
                Email <span style={{ color: "#ef4444" }}>*</span>
              </label>
              <input
                type="email"
                name="email"
                value={values.email}
                onChange={handleInput}
                placeholder="your@email.com"
                style={{
                  width: "100%",
                  padding: "clamp(10px, 2vw, 14px)",
                  border: errors.email ? "2px solid #ef4444" : "1px solid #d1d5db",
                  borderRadius: "clamp(6px, 1.5vw, 10px)",
                  fontSize: "clamp(14px, 1.5vw, 15px)",
                  outline: "none",
                  boxSizing: "border-box",
                  transition: "border-color 0.2s",
                }}
                onFocus={(e) => {
                  if (!errors.email) e.target.style.borderColor = "#6366f1";
                }}
                onBlur={(e) => {
                  if (!errors.email) e.target.style.borderColor = "#d1d5db";
                }}
              />
              {errors.email && (
                <span
                  style={{
                    fontSize: "clamp(11px, 1.3vw, 13px)",
                    color: "#ef4444",
                    display: "block",
                    paddingTop: "clamp(3px, 0.8vw, 6px)",
                  }}
                >
                  {errors.email}
                </span>
              )}
            </div>

            {/* Message */}
            <div style={{ gridColumn: "1 / -1" }}>
              <label
                style={{
                  display: "block",
                  fontSize: "clamp(13px, 1.5vw, 15px)",
                  fontWeight: "600",
                  color: "#374151",
                  paddingBottom: "clamp(4px, 1vw, 8px)",
                }}
              >
                Message <span style={{ color: "#ef4444" }}>*</span>
              </label>
              <textarea
                name="message"
                value={values.message}
                onChange={handleInput}
                placeholder="Tell us more about your enquiry..."
                rows="5"
                style={{
                  width: "100%",
                  padding: "clamp(10px, 2vw, 14px)",
                  border: errors.message ? "2px solid #ef4444" : "1px solid #d1d5db",
                  borderRadius: "clamp(6px, 1.5vw, 10px)",
                  fontSize: "clamp(14px, 1.5vw, 15px)",
                  outline: "none",
                  resize: "vertical",
                  fontFamily: "inherit",
                  boxSizing: "border-box",
                  transition: "border-color 0.2s",
                  minHeight: "100px",
                }}
                onFocus={(e) => {
                  if (!errors.message) e.target.style.borderColor = "#6366f1";
                }}
                onBlur={(e) => {
                  if (!errors.message) e.target.style.borderColor = "#d1d5db";
                }}
              />
              {errors.message && (
                <span
                  style={{
                    fontSize: "clamp(11px, 1.3vw, 13px)",
                    color: "#ef4444",
                    display: "block",
                    paddingTop: "clamp(3px, 0.8vw, 6px)",
                  }}
                >
                  {errors.message}
                </span>
              )}
            </div>

            {/* Submit Button */}
            <div style={{ gridColumn: "1 / -1" }}>
              <button
                type="submit"
                disabled={isLoading}
                style={{
                  width: "100%",
                  padding: "clamp(12px, 2vw, 16px)",
                  background: isLoading ? "#9ca3af" : "#6366f1",
                  color: "#ffffff",
                  border: "none",
                  borderRadius: "clamp(6px, 1.5vw, 10px)",
                  fontSize: "clamp(15px, 1.8vw, 17px)",
                  fontWeight: "600",
                  cursor: isLoading ? "not-allowed" : "pointer",
                  transition: "all 0.3s",
                  boxShadow: isLoading
                    ? "none"
                    : "0 4px 12px rgba(99, 102, 241, 0.3)",
                }}
                onMouseEnter={(e) => {
                  if (!isLoading) {
                    e.target.style.background = "#4f46e5";
                    e.target.style.transform = "translateY(-2px)";
                    e.target.style.boxShadow = "0 6px 16px rgba(99, 102, 241, 0.4)";
                  }
                }}
                onMouseLeave={(e) => {
                  if (!isLoading) {
                    e.target.style.background = "#6366f1";
                    e.target.style.transform = "translateY(0)";
                    e.target.style.boxShadow = "0 4px 12px rgba(99, 102, 241, 0.3)";
                  }
                }}
              >
                {isLoading ? "Sending..." : "Send Request"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ContactForm;
