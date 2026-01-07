import { LuPhoneCall } from "react-icons/lu";
import { FaWhatsapp } from "react-icons/fa";
import { useState, useEffect } from "react";
import "../../css/bubble.css";

const Bubbles = () => {
  const [isVisible, setIsVisible] = useState(false);

  /* ---- SAFETY: Always visible after mount (mobile safe) ---- */
  useEffect(() => {
    setIsVisible(true);
  }, []);

  const bubbles = [
    {
      id: "whatsapp",
      icon: FaWhatsapp,
      href: "https://wa.me/9942909629",
      label: "WhatsApp",
    },
    {
      id: "call",
      icon: LuPhoneCall,
      href: "tel:+919942909629",
      label: "Call",
    },
  ];

  return (
    <div className={`bubbles-container ${isVisible ? "visible" : ""}`}>
      <div className="bubbles">
        {bubbles.map((bubble, index) => (
          <div
            key={bubble.id}
            className="bubble-wrapper"
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <a
              href={bubble.href}
              target={bubble.href.startsWith("http") ? "_blank" : "_self"}
              rel="noopener noreferrer"
              className="bubble-link"
              aria-label={bubble.label}
            >
              <div className={`bubble ${bubble.id}-bubble`}>
                <bubble.icon className="bubble-icon" />
              </div>

              <div className="bubble-tooltip">
                <span>{bubble.label}</span>
              </div>
            </a>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Bubbles;
