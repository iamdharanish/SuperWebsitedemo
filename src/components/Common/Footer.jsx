import React from "react";
import { Link } from "react-router-dom";
import { 
  FaLocationDot, 
  FaEnvelope, 
  FaPhone, 
  FaFacebookF, 
  FaInstagram, 
  FaLinkedinIn, 
  FaYoutube, 
  FaTwitter
} from "react-icons/fa6";
import { FaArrowRight } from "react-icons/fa";
import Logo from "../../images/logo.webp";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer style={styles.footer}>
      {/* Main Footer Content */}
      <div style={styles.mainSection}>
        <div style={styles.container}>
          <div style={styles.grid}>
            
            {/* Company Info Section */}
            <div style={styles.companySection}>
              <div style={styles.logoWrapper}>
                <img src={Logo} alt="Super Group" style={styles.logo} />
              </div>
              <p style={styles.description}>
                A trusted leader in infrastructure and technology solutions, 
                delivering excellence through innovation and quality service 
                since our inception.
              </p>
              
              {/* Social Media Links */}
              <div style={styles.socialSection}>
                <p style={styles.socialLabel}>Connect With Us</p>
                <div style={styles.socialIcons}>
                  <SocialLink 
                    href="https://www.facebook.com/profile.php?id=61576595240990" 
                    icon={<FaFacebookF />}
                    label="Facebook"
                  />
                  <SocialLink 
                    href="https://www.instagram.com/super_group_of_companies/" 
                    icon={<FaInstagram />}
                    label="Instagram"
                  />
                  <SocialLink 
                    href="https://www.linkedin.com/in/super-group-9bb6b3365/" 
                    icon={<FaLinkedinIn />}
                    label="LinkedIn"
                  />
                  <SocialLink 
                    href="https://x.com/SuperG54515" 
                    icon={<FaTwitter />}
                    label="Twitter"
                  />
                  <SocialLink 
                    href="https://youtube.com/@supergroupscbe?si=BASsa9UI9pbw7QrH" 
                    icon={<FaYoutube />}
                    label="YouTube"
                  />
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div style={styles.linksColumn}>
              <h3 style={styles.columnTitle}>Quick Links</h3>
              <div style={styles.divider}></div>
              <nav style={styles.navList}>
                <NavLink to="/" label="Home" />
                <NavLink to="/about" label="About Us" />
                <NavLink to="/contact" label="Contact Support" />
                <NavLink to="/career" label="Career Opportunities" />
              </nav>
            </div>

            {/* Our Divisions */}
            <div style={styles.linksColumn}>
              <h3 style={styles.columnTitle}>Our Divisions</h3>
              <div style={styles.divider}></div>
              <nav style={styles.navList}>
                <NavLink to="/Super-textile-works" label="Super Textile Services" />
                <NavLink 
                  to="https://shei.co.in/" 
                  label="Sudharsan Heavy Engineering" 
                  isExternal 
                />
              </nav>
            </div>

            {/* Contact Information */}
            <div style={styles.contactColumn}>
              <h3 style={styles.columnTitle}>Contact Information</h3>
              <div style={styles.divider}></div>
              
              <div style={styles.contactList}>
                {/* Address */}
                <div style={styles.contactItem}>
                  <div style={styles.iconBox}>
                    <FaLocationDot style={styles.contactIcon} />
                  </div>
                  <div style={styles.contactText}>
                    <p style={styles.contactLabel}>Office Address</p>
                    <p style={styles.contactValue}>
                      100, Athipalayam Road<br />
                      Chinnavedampatti<br />
                      Coimbatore, Tamil Nadu 641049
                    </p>
                  </div>
                </div>

                {/* Email */}
                <div style={styles.contactItem}>
                  <div style={styles.iconBox}>
                    <FaEnvelope style={styles.contactIcon} />
                  </div>
                  <div style={styles.contactText}>
                    <p style={styles.contactLabel}>Email Address</p>
                    <a 
                      href="mailto:info@supergroupscbe.com" 
                      style={styles.contactLink}
                      onMouseEnter={(e) => e.target.style.color = '#0891b2'}
                      onMouseLeave={(e) => e.target.style.color = '#4b5563'}
                    >
                      info@supergroupscbe.com
                    </a>
                  </div>
                </div>

                {/* Phone */}
                <div style={styles.contactItem}>
                  <div style={styles.iconBox}>
                    <FaPhone style={styles.contactIcon} />
                  </div>
                  <div style={styles.contactText}>
                    <p style={styles.contactLabel}>Phone Numbers</p>
                    <div style={styles.phoneList}>
                      <a 
                        href="tel:9942909628" 
                        style={styles.contactLink}
                        onMouseEnter={(e) => e.target.style.color = '#0891b2'}
                        onMouseLeave={(e) => e.target.style.color = '#4b5563'}
                      >
                        +91 99429 09628
                      </a>
                      <a 
                        href="tel:9942909627" 
                        style={styles.contactLink}
                        onMouseEnter={(e) => e.target.style.color = '#0891b2'}
                        onMouseLeave={(e) => e.target.style.color = '#4b5563'}
                      >
                        +91 99429 09627
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Map Button */}
              <a 
                href="https://maps.google.com/?q=11.056621,76.982782" 
                target="_blank" 
                rel="noopener noreferrer"
                style={styles.mapButton}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = '#0891b2';
                  e.currentTarget.style.color = '#ffffff';
                  e.currentTarget.style.transform = 'translateY(-2px)';
                  e.currentTarget.style.boxShadow = '0 4px 12px rgba(8, 145, 178, 0.3)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = 'transparent';
                  e.currentTarget.style.color = '#0891b2';
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = 'none';
                }}
              >
                View Location on Map
                <FaArrowRight style={styles.mapButtonIcon} />
              </a>
            </div>

          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div style={styles.bottomBar}>
        <div style={styles.container}>
          <div style={styles.bottomContent}>
            <p style={styles.copyright}>
              © {currentYear} Super Group. All Rights Reserved.
            </p>
            <div style={styles.legalLinks}>
              <Link 
                to="/privacy" 
                style={styles.legalLink}
                onMouseEnter={(e) => e.target.style.color = '#0891b2'}
                onMouseLeave={(e) => e.target.style.color = '#6b7280'}
              >
                Privacy Policy
              </Link>
              <span style={styles.separator}>•</span>
              <Link 
                to="/terms" 
                style={styles.legalLink}
                onMouseEnter={(e) => e.target.style.color = '#0891b2'}
                onMouseLeave={(e) => e.target.style.color = '#6b7280'}
              >
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

// Navigation Link Component
const NavLink = ({ to, label, isExternal }) => {
  const [isHovered, setIsHovered] = React.useState(false);

  const linkStyle = {
    ...styles.navLink,
    ...(isHovered && styles.navLinkHover)
  };

  if (isExternal) {
    return (
      <a
        href={to}
        target="_blank"
        rel="noopener noreferrer"
        style={linkStyle}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <span style={styles.linkArrow}>›</span>
        <span>{label}</span>
      </a>
    );
  }

  return (
    <Link
      to={to}
      style={linkStyle}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <span style={styles.linkArrow}>›</span>
      <span>{label}</span>
    </Link>
  );
};

// Social Link Component
const SocialLink = ({ href, icon, label }) => {
  const [isHovered, setIsHovered] = React.useState(false);

  const linkStyle = {
    ...styles.socialLink,
    ...(isHovered && styles.socialLinkHover)
  };

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      style={linkStyle}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      aria-label={label}
      title={label}
    >
      {icon}
    </a>
  );
};

// Responsive Professional Styles
const styles = {
  footer: {
    backgroundColor: '#ffffff',
    borderTop: '1px solid #e5e7eb',
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
    width: '100%',
    boxSizing: 'border-box',
  },

  mainSection: {
    padding: '60px 0 40px',
    backgroundColor: '#ffffff',
  },

  container: {
    maxWidth: '1400px',
    margin: '0 auto',
    padding: '0 20px',
    boxSizing: 'border-box',
  },

  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
    gap: '40px',
    '@media (maxWidth: 768px)': {
      gridTemplateColumns: '1fr',
      gap: '32px',
    },
  },

  // Company Section
  companySection: {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
    minWidth: '260px',
  },

  logoWrapper: {
    marginBottom: '8px',
  },

  logo: {
    width: '160px',
    maxWidth: '100%',
    height: 'auto',
    display: 'block',
  },

  description: {
    fontSize: '14px',
    lineHeight: '1.7',
    color: '#6b7280',
    margin: 0,
    maxWidth: '340px',
  },

  socialSection: {
    marginTop: '8px',
  },

  socialLabel: {
    fontSize: '13px',
    fontWeight: '600',
    color: '#374151',
    marginBottom: '14px',
    margin: '0 0 14px 0',
    textTransform: 'uppercase',
    letterSpacing: '0.5px',
  },

  socialIcons: {
    display: 'flex',
    gap: '10px',
    flexWrap: 'wrap',
  },

  socialLink: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '42px',
    height: '42px',
    borderRadius: '8px',
    backgroundColor: '#f3f4f6',
    color: '#6b7280',
    fontSize: '18px',
    textDecoration: 'none',
    transition: 'all 0.3s ease',
    border: '1px solid #e5e7eb',
    cursor: 'pointer',
  },

  socialLinkHover: {
    backgroundColor: '#0891b2',
    color: '#ffffff',
    borderColor: '#0891b2',
    transform: 'translateY(-3px)',
    boxShadow: '0 4px 8px rgba(8, 145, 178, 0.25)',
  },

  // Links Column
  linksColumn: {
    display: 'flex',
    flexDirection: 'column',
    minWidth: '200px',
  },

  columnTitle: {
    fontSize: '17px',
    fontWeight: '700',
    color: '#111827',
    margin: '0 0 10px 0',
    letterSpacing: '0.2px',
  },

  divider: {
    width: '36px',
    height: '3px',
    backgroundColor: '#0891b2',
    marginBottom: '20px',
    borderRadius: '2px',
  },

  navList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
  },

  navLink: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    color: '#6b7280',
    textDecoration: 'none',
    fontSize: '14px',
    transition: 'all 0.2s ease',
    padding: '4px 0',
    cursor: 'pointer',
  },

  navLinkHover: {
    color: '#0891b2',
    paddingLeft: '6px',
  },

  linkArrow: {
    fontSize: '16px',
    fontWeight: '600',
    transition: 'transform 0.2s ease',
    display: 'inline-block',
    minWidth: '12px',
  },

  // Contact Column
  contactColumn: {
    display: 'flex',
    flexDirection: 'column',
    minWidth: '280px',
  },

  contactList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
    marginBottom: '20px',
  },

  contactItem: {
    display: 'flex',
    gap: '14px',
    alignItems: 'flex-start',
  },

  iconBox: {
    width: '42px',
    height: '42px',
    minWidth: '42px',
    borderRadius: '8px',
    backgroundColor: '#eff6ff',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
    border: '1px solid #dbeafe',
  },

  contactIcon: {
    fontSize: '17px',
    color: '#0891b2',
  },

  contactText: {
    display: 'flex',
    flexDirection: 'column',
    gap: '6px',
    flex: 1,
    minWidth: 0,
  },

  contactLabel: {
    fontSize: '12px',
    fontWeight: '600',
    color: '#374151',
    margin: 0,
    textTransform: 'uppercase',
    letterSpacing: '0.5px',
  },

  contactValue: {
    fontSize: '14px',
    lineHeight: '1.6',
    color: '#4b5563',
    margin: 0,
    wordWrap: 'break-word',
  },

  contactLink: {
    fontSize: '14px',
    color: '#4b5563',
    textDecoration: 'none',
    transition: 'color 0.2s ease',
    wordWrap: 'break-word',
    display: 'block',
  },

  phoneList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '4px',
  },

  mapButton: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '10px',
    padding: '12px 22px',
    backgroundColor: 'transparent',
    color: '#0891b2',
    border: '2px solid #0891b2',
    borderRadius: '8px',
    fontSize: '14px',
    fontWeight: '600',
    textDecoration: 'none',
    transition: 'all 0.3s ease',
    cursor: 'pointer',
    width: 'fit-content',
    boxSizing: 'border-box',
  },

  mapButtonIcon: {
    fontSize: '13px',
  },

  // Bottom Bar
  bottomBar: {
    backgroundColor: '#f9fafb',
    borderTop: '1px solid #e5e7eb',
    padding: '24px 0',
  },

  bottomContent: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '16px',
    rowGap: '12px',
  },

  copyright: {
    fontSize: '14px',
    color: '#6b7280',
    margin: 0,
  },

  legalLinks: {
    display: 'flex',
    alignItems: 'center',
    gap: '14px',
    flexWrap: 'wrap',
  },

  legalLink: {
    fontSize: '14px',
    color: '#6b7280',
    textDecoration: 'none',
    transition: 'color 0.2s ease',
    cursor: 'pointer',
  },

  separator: {
    color: '#cbd5db',
    fontSize: '16px',
    fontWeight: '600',
  },
};

export default Footer;