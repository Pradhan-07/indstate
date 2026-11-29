import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ShieldCheck, Mail, Phone, MapPin, Award, CheckCircle
} from 'lucide-react';
import { INDIAN_STATES, UNION_TERRITORIES } from '../../data/indianStatesAndCities';
import IndstateLogo from './IndstateLogo';
import { triggerCallNotification } from '../../services/leadNotificationService';

const footerEase = [0.22, 1, 0.36, 1];

const badgesContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.04
    }
  }
};

const badgeItemVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.4,
      ease: footerEase
    }
  }
};

const dividerVariants = {
  hidden: { scaleX: 0 },
  visible: {
    scaleX: 1,
    transition: {
      duration: 0.6,
      ease: footerEase
    }
  }
};

const columnsContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.06
    }
  }
};

const columnItemVariants = {
  hidden: { opacity: 0, y: 14 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.45,
      ease: footerEase
    }
  }
};

const directoryHeaderVariants = {
  hidden: { opacity: 0, y: 8 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.35,
      ease: footerEase
    }
  }
};

const statesContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.015,
      delayChildren: 0.04
    }
  }
};

const utContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.02,
      delayChildren: 0.04
    }
  }
};

const directoryItemVariants = {
  hidden: { opacity: 0, y: 5 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.25,
      ease: 'easeOut'
    }
  }
};

export default function Footer() {
  return (
    <footer style={{ background: 'var(--navy)', color: 'var(--text-on-navy-muted)', paddingTop: '64px' }}>
      <div className="container">
        {/* 1. TOP FEATURE HIGHLIGHTS BAR (TRUST BADGES) */}
        <motion.div
          className="footer-badges-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: '24px',
            paddingBottom: '48px'
          }}
          variants={badgesContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <motion.div
            className="footer-badge-card"
            variants={badgeItemVariants}
            style={{ display: 'flex', gap: '14px', alignItems: 'flex-start' }}
          >
            <div className="footer-badge-icon">
              <ShieldCheck size={24} color="var(--brass)" />
            </div>
            <div>
              <h4 style={{ color: 'var(--white)', fontSize: '16px', marginBottom: '4px' }}>100% RERA Verified</h4>
              <p style={{ fontSize: '13.5px', lineHeight: 1.55, color: 'var(--text-on-navy-muted)', margin: 0 }}>
                Every project verified with State RERA registration numbers before listing.
              </p>
            </div>
          </motion.div>

          <motion.div
            className="footer-badge-card"
            variants={badgeItemVariants}
            style={{ display: 'flex', gap: '14px', alignItems: 'flex-start' }}
          >
            <div className="footer-badge-icon">
              <Award size={24} color="var(--brass)" />
            </div>
            <div>
              <h4 style={{ color: 'var(--white)', fontSize: '16px', marginBottom: '4px' }}>Zero Brokerage Direct</h4>
              <p style={{ fontSize: '13.5px', lineHeight: 1.55, color: 'var(--text-on-navy-muted)', margin: 0 }}>
                Connect directly with genuine property owners & builders across India.
              </p>
            </div>
          </motion.div>

          <motion.div
            className="footer-badge-card"
            variants={badgeItemVariants}
            style={{ display: 'flex', gap: '14px', alignItems: 'flex-start' }}
          >
            <div className="footer-badge-icon">
              <CheckCircle size={24} color="var(--brass)" />
            </div>
            <div>
              <h4 style={{ color: 'var(--white)', fontSize: '16px', marginBottom: '4px' }}>Transparent Carpet Area</h4>
              <p style={{ fontSize: '13.5px', lineHeight: 1.55, color: 'var(--text-on-navy-muted)', margin: 0 }}>
                Clear demarcation of usable carpet area vs super built-up area under Indian law.
              </p>
            </div>
          </motion.div>
        </motion.div>

        {/* Divider 1 */}
        <motion.div
          className="footer-divider-line"
          variants={dividerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        />

        {/* 2. MAIN 3-COLUMN FOOTER LINKS */}
        <motion.div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: '40px',
            padding: '48px 0'
          }}
          variants={columnsContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
        >
          {/* Column 1: Brand Info & Contact */}
          <motion.div variants={columnItemVariants}>
            <div style={{ marginBottom: '16px' }}>
              <Link to="/" style={{ textDecoration: 'none', display: 'inline-block' }}>
                <IndstateLogo height={44} isDark={true} />
              </Link>
            </div>
            <p style={{ fontSize: '13.5px', lineHeight: 1.6, marginBottom: '18px', color: 'var(--text-on-navy-muted)' }}>
              India's premier RERA-certified real estate platform connecting home buyers, tenants, and investors with verified properties across all 28 States and 8 Union Territories.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '9px', fontSize: '13.5px', color: 'var(--text-on-navy)' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <MapPin size={15} color="var(--brass)" />
                BKC Corporate Park, Bandra East, Mumbai 400051
              </span>
              <a
                href="https://wa.me/916207211360"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => {
                  triggerCallNotification({
                    source: 'Footer: Helpline WhatsApp Link',
                    context: 'Visitor clicked Helpline No. in footer'
                  });
                }}
                style={{ display: 'flex', alignItems: 'center', gap: '8px', textDecoration: 'none' }}
                className="footer-interactive-link"
              >
                <Phone size={15} color="var(--brass)" />
                Helpline No.: +91 6207 211 360
              </a>
              <a
                href="mailto:ind.state.build@gmail.com"
                style={{ display: 'flex', alignItems: 'center', gap: '8px', textDecoration: 'none' }}
                className="footer-interactive-link"
              >
                <Mail size={15} color="var(--brass)" />
                ind.state.build@gmail.com
              </a>
            </div>
          </motion.div>

          {/* Column 2: Explore Properties */}
          <motion.div variants={columnItemVariants}>
            <h4 style={{ color: 'var(--white)', fontSize: '16px', marginBottom: '18px', fontFamily: 'var(--font-display)' }}>
              Explore Properties
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '13.5px', padding: 0, margin: 0 }}>
              <li><Link to="/properties?purpose=Buy" className="footer-interactive-link">Flats & Apartments for Sale</Link></li>
              <li><Link to="/properties?purpose=Rent" className="footer-interactive-link">Rental Homes & Penthouses</Link></li>
              <li><Link to="/properties?purpose=PG-Co-living" className="footer-interactive-link">PG & Techie Co-Living</Link></li>
              <li><Link to="/properties?purpose=Commercial" className="footer-interactive-link">Commercial Office & Retail</Link></li>
              <li><Link to="/properties?purpose=Plots" className="footer-interactive-link">Residential Land & Plots</Link></li>
              <li>
                <Link to="/properties?reraOnly=true" className="footer-interactive-link" style={{ fontWeight: 500 }}>
                  RERA Approved Projects
                </Link>
              </li>
            </ul>
          </motion.div>

          {/* Column 3: Tools & Legal */}
          <motion.div variants={columnItemVariants}>
            <h4 style={{ color: 'var(--white)', fontSize: '16px', marginBottom: '18px', fontFamily: 'var(--font-display)' }}>
              Tools & Legal
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '13.5px', padding: 0, margin: 0 }}>
              <li><Link to="/calculator" className="footer-interactive-link">Indian Home Loan EMI Calculator</Link></li>
              <li><Link to="/compare" className="footer-interactive-link">Compare Properties Side-by-Side</Link></li>
              <li><Link to="/agents" className="footer-interactive-link">Find Certified RERA Agents</Link></li>
              <li><Link to="/blog" className="footer-interactive-link">Indian Real Estate News & Insights</Link></li>
              <li><Link to="/rera-disclaimer" className="footer-interactive-link">RERA Disclaimer & State Portals</Link></li>
              <li><Link to="/about" className="footer-interactive-link">About INDSTATE</Link></li>
              <li><Link to="/contact" className="footer-interactive-link">Contact Our City Hubs</Link></li>
            </ul>
          </motion.div>
        </motion.div>

        {/* Divider 2 */}
        <motion.div
          className="footer-divider-line"
          variants={dividerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        />

        {/* 3. ALL 28 STATES & 8 UNION TERRITORIES DIRECTORY */}
        <div style={{ padding: '36px 0' }}>
          <motion.h5
            variants={directoryHeaderVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            style={{ color: 'var(--white)', fontSize: '15px', marginBottom: '14px', fontFamily: 'var(--font-display)', fontWeight: 600 }}
          >
            All 28 Indian States Directory
          </motion.h5>

          <motion.div
            className="footer-states-grid"
            style={{ display: 'flex', flexWrap: 'wrap', gap: '8px 16px', fontSize: '12.5px' }}
            variants={statesContainerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
          >
            {INDIAN_STATES.map(s => (
              <motion.div key={s.code} variants={directoryItemVariants}>
                <Link
                  to={`/properties?state=${encodeURIComponent(s.name)}`}
                  className="footer-state-link"
                >
                  {s.name}
                </Link>
              </motion.div>
            ))}
          </motion.div>

          <motion.h5
            variants={directoryHeaderVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            style={{ color: 'var(--white)', fontSize: '15px', marginTop: '24px', marginBottom: '14px', fontFamily: 'var(--font-display)', fontWeight: 600 }}
          >
            Union Territories
          </motion.h5>

          <motion.div
            className="footer-ut-grid"
            style={{ display: 'flex', flexWrap: 'wrap', gap: '8px 16px', fontSize: '12.5px' }}
            variants={utContainerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
          >
            {UNION_TERRITORIES.map(u => (
              <motion.div key={u.code} variants={directoryItemVariants}>
                <Link
                  to={`/properties?state=${encodeURIComponent(u.name)}`}
                  className="footer-state-link"
                >
                  {u.name}
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Divider 3 */}
        <motion.div
          className="footer-divider-line"
          variants={dividerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        />

        {/* 4. BOTTOM LEGAL & RERA STATUTORY ROW */}
        <motion.div
          style={{ padding: '24px 0', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '16px', fontSize: '12.5px' }}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.45, ease: 'easeOut', delay: 0.08 }}
          viewport={{ once: true }}
        >
          <div style={{ color: 'var(--text-on-navy-muted)' }}>
            © {new Date().getFullYear()} INDSTATE Technologies India Pvt. Ltd. All rights reserved. Built in India.
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px 16px', alignItems: 'center' }}>
            <Link to="/rera-disclaimer" className="footer-interactive-link" style={{ fontSize: '12.5px' }}>RERA Statutory Disclaimer</Link>
            <Link to="/privacy" className="footer-interactive-link" style={{ fontSize: '12.5px' }}>Privacy Policy</Link>
            <Link to="/terms" className="footer-interactive-link" style={{ fontSize: '12.5px' }}>Terms & Conditions</Link>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
