import React, { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform, useMotionValueEvent } from 'framer-motion';
import {
  Search, ShieldCheck, Car, KeyRound, CheckCircle2,
  ArrowRight, Layers, BadgeCheck
} from 'lucide-react';
import TextReveal from '../common/TextReveal';
import { Link } from 'react-router-dom';

const cardsData = [
  {
    id: 1,
    stepNum: '01',
    tag: 'Search & Filter',
    title: 'Pinpoint Certified Homes Across 28 States',
    desc: 'Filter residential apartments, luxury villas, builder floors, or commercial spaces across 500+ Indian cities. Every listing features verified RERA carpet area measurements — zero super built-up inflation.',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
    badgeTop: '10,000+ Certified Properties',
    badgeBottom: '28 States + 8 UTs',
    stat1Label: 'Coverage / Scope',
    stat1Value: '500+ Indian Cities',
    stat2Label: 'Area Guarantee',
    stat2Value: '100% Carpet Audited',
    highlight: 'State RERA Registration Verified & No Ghost Listings',
    ctaText: 'Explore Certified Homes',
    ctaLink: '/properties',
    icon: <Search size={14} />
  },
  {
    id: 2,
    stepNum: '02',
    tag: 'Legal Due Diligence',
    title: 'Instant State RERA & Title Verification',
    desc: 'Inspect sanctioned layout plans, builder escrow compliance, encumbrance certificates, and RERA delivery track records directly from state registries before paying any deposit.',
    image: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=1200&q=80',
    badgeTop: 'Government Registry Audited',
    badgeBottom: '70% Escrow Protection',
    stat1Label: 'Title Record Status',
    stat1Value: '100% Encumbrance Free',
    stat2Label: 'Handover Metric',
    stat2Value: 'Zero Delayed Projects',
    highlight: 'Direct Link to State RERA Public Registries',
    ctaText: 'Verify Sanctioned Plans',
    ctaLink: '/properties',
    icon: <ShieldCheck size={14} />
  },
  {
    id: 3,
    stepNum: '03',
    tag: 'Physical Verification',
    title: 'Free Escorted Site Inspections',
    desc: 'Select your convenient weekend date and time slot. Our certified local property advisors escort you and your family to the site, providing objective inspection of sunlight, Vastu entries, and road connectivity.',
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
    badgeTop: 'Certified Property Advisor Escort',
    badgeBottom: '100% Free Family Visit',
    stat1Label: 'Advisory Service',
    stat1Value: 'Local Real-Estate Expert',
    stat2Label: 'Quality Assurance',
    stat2Value: 'Vastu, Light & Road Audit',
    highlight: 'Unbiased On-Site Assessment & Neighborhood Check',
    ctaText: 'Schedule Free Inspection',
    ctaLink: '/agents',
    icon: <Car size={14} />
  },
  {
    id: 4,
    stepNum: '04',
    tag: 'Zero Brokerage',
    title: 'Direct Owner Connect & 8.40% Bank Loans',
    desc: 'Complete your transaction directly with verified property owners or Grade-A builders with zero middleman commissions. Seamless home loan sanctioning with SBI, HDFC, and ICICI.',
    image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1200&q=80',
    badgeTop: 'Direct Owner & Builder Network',
    badgeBottom: 'Save ₹2.5L+ in Commissions',
    stat1Label: 'Commission Fee',
    stat1Value: '₹0 Brokerage (100% Free)',
    stat2Label: 'Home Loan Rate',
    stat2Value: 'From 8.40% p.a.',
    highlight: 'SBI, HDFC & ICICI Preferred Partner Sanctions',
    ctaText: 'Get Direct Owner Connect',
    ctaLink: '/contact',
    icon: <KeyRound size={14} />
  }
];

export default function HowItWorksSticky() {
  const containerRef = useRef(null);
  const [activeStep, setActiveStep] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 1024);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end']
  });

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    if (isMobile) return;
    let next = 0;
    if (latest < 0.25) next = 0;
    else if (latest < 0.55) next = 1;
    else if (latest < 0.82) next = 2;
    else next = 3;

    setActiveStep((prev) => (prev !== next ? next : prev));
  });

  const handleNavClick = (idx) => {
    setActiveStep(idx);
    if (isMobile) {
      const cardEl = document.getElementById(`how-it-works-step-${idx + 1}`);
      if (cardEl) {
        cardEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
      return;
    }
    if (!containerRef.current) return;
    const container = containerRef.current;
    const rect = container.getBoundingClientRect();
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    const containerTop = rect.top + scrollTop;
    const scrollDistance = container.offsetHeight - window.innerHeight;

    const stepTargets = [0.05, 0.38, 0.68, 0.94];
    const targetScroll = containerTop + stepTargets[idx] * scrollDistance;

    window.scrollTo({
      top: targetScroll,
      behavior: 'smooth'
    });
  };

  // Subtle, smooth scroll transforms without overshoot
  const card0Scale = useTransform(scrollYProgress, [0, 0.20, 0.30], [1, 1, 0.96]);
  const card0Y = useTransform(scrollYProgress, [0, 0.20, 0.30], [0, 0, -14]);
  const card0Opacity = useTransform(scrollYProgress, [0, 0.20, 0.30], [1, 1, 0.45]);
  const card0ImageScale = useTransform(scrollYProgress, [0, 0.20], [1, 1]);

  const card1Y = useTransform(
    scrollYProgress,
    [0, 0.18, 0.30, 0.50, 0.60],
    ['110%', '110%', '0%', '0%', '-14px']
  );
  const card1Scale = useTransform(
    scrollYProgress,
    [0, 0.30, 0.50, 0.60],
    [1, 1, 1, 0.96]
  );
  const card1Opacity = useTransform(
    scrollYProgress,
    [0, 0.18, 0.30, 0.50, 0.60],
    [0, 0.5, 1, 1, 0.45]
  );
  const card1ImageScale = useTransform(scrollYProgress, [0.18, 0.30], [1.04, 1]);

  const card2Y = useTransform(
    scrollYProgress,
    [0, 0.48, 0.60, 0.78, 0.88],
    ['110%', '110%', '0%', '0%', '-14px']
  );
  const card2Scale = useTransform(
    scrollYProgress,
    [0, 0.60, 0.78, 0.88],
    [1, 1, 1, 0.96]
  );
  const card2Opacity = useTransform(
    scrollYProgress,
    [0, 0.48, 0.60, 0.78, 0.88],
    [0, 0.5, 1, 1, 0.45]
  );
  const card2ImageScale = useTransform(scrollYProgress, [0.48, 0.60], [1.04, 1]);

  const card3Y = useTransform(
    scrollYProgress,
    [0, 0.76, 0.88, 1.0],
    ['110%', '110%', '0%', '0%']
  );
  const card3Scale = useTransform(scrollYProgress, [0, 0.88, 1.0], [1, 1, 1]);
  const card3Opacity = useTransform(scrollYProgress, [0, 0.76, 0.88, 1.0], [0, 0.5, 1, 1]);
  const card3ImageScale = useTransform(scrollYProgress, [0.76, 0.88], [1.04, 1]);

  const cardMotionProps = [
    { y: card0Y, scale: card0Scale, opacity: card0Opacity, imgScale: card0ImageScale, zIndex: 1 },
    { y: card1Y, scale: card1Scale, opacity: card1Opacity, imgScale: card1ImageScale, zIndex: 2 },
    { y: card2Y, scale: card2Scale, opacity: card2Opacity, imgScale: card2ImageScale, zIndex: 3 },
    { y: card3Y, scale: card3Scale, opacity: card3Opacity, imgScale: card3ImageScale, zIndex: 4 },
  ];

  return (
    <section ref={containerRef} className="hedvig-scroll-section" id="how-it-works">
      <div className="hedvig-sticky-viewport">
        <div className="hedvig-header">
          <TextReveal
            text="How INDSTATE Transforms Indian Home Buying"
            className="section-title"
            tag="h2"
          />
          <p
            className="section-subtitle"
            style={{ maxWidth: '640px', margin: '8px auto 0 auto', fontSize: '15px' }}
          >
            A transparent 4-stage process replacing guesswork with audited RERA documentation and zero brokerage costs.
          </p>

          {/* Interactive Step Navigation Bar — Active step keeps solid Navy fill with Brass accent */}
          <div className="hedvig-nav-bar">
            {cardsData.map((step, idx) => {
              const isActive = activeStep === idx;
              return (
                <button
                  key={step.id}
                  type="button"
                  onClick={() => handleNavClick(idx)}
                  className={`hedvig-nav-pill ${isActive ? 'active' : ''}`}
                >
                  <span
                    style={{
                      color: isActive ? 'var(--brass)' : 'var(--navy)',
                      display: 'flex',
                      alignItems: 'center'
                    }}
                  >
                    {step.icon}
                  </span>
                  <span>{step.stepNum} — {step.tag}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="hedvig-cards-stage">
          {cardsData.map((card, idx) => {
            const motionStyle = cardMotionProps[idx];

            return (
              <motion.div
                key={card.id}
                id={`how-it-works-step-${idx + 1}`}
                className="hedvig-card"
                style={isMobile ? {
                  position: 'relative',
                  transform: 'none',
                  opacity: 1
                } : {
                  y: motionStyle.y,
                  scale: motionStyle.scale,
                  opacity: motionStyle.opacity,
                  zIndex: motionStyle.zIndex
                }}
              >
                {/* Left Column */}
                <div className="hedvig-card-media">
                  <div className="hedvig-card-media-inner">
                    <motion.img
                      src={card.image}
                      alt={card.title}
                      className="hedvig-card-img"
                      style={isMobile ? {} : { scale: motionStyle.imgScale }}
                      loading="eager"
                    />
                    <div className="hedvig-card-media-overlay" />

                    <div className="hedvig-card-badge-top">
                      <span style={{ color: 'var(--brass)', display: 'flex', alignItems: 'center' }}>{card.icon}</span>
                      <span>{card.badgeTop}</span>
                    </div>

                    <div className="hedvig-card-badge-bottom">
                      <BadgeCheck size={15} color="var(--brass)" />
                      <span>{card.badgeBottom}</span>
                    </div>
                  </div>
                </div>

                {/* Right Column */}
                <div className="hedvig-card-content">
                  <div>
                    <div className="hedvig-card-step-badge">
                      <span className="hedvig-step-num-pill">
                        STEP {card.stepNum}
                      </span>
                      <span className="hedvig-step-tag-text">
                        {card.tag}
                      </span>
                    </div>

                    <h3 className="hedvig-card-title">
                      {card.title}
                    </h3>

                    <p className="hedvig-card-desc">
                      {card.desc}
                    </p>
                  </div>

                  <div>
                    <div className="hedvig-stats-box">
                      <div>
                        <div className="hedvig-stat-label">{card.stat1Label}</div>
                        <div className="hedvig-stat-value">{card.stat1Value}</div>
                      </div>
                      <div>
                        <div className="hedvig-stat-label">{card.stat2Label}</div>
                        <div className="hedvig-stat-value" style={{ color: 'var(--navy)' }}>
                          {card.stat2Value}
                        </div>
                      </div>
                    </div>

                    <div className="hedvig-highlight-line">
                      <CheckCircle2 size={16} color="var(--navy)" style={{ flexShrink: 0 }} />
                      <span>{card.highlight}</span>
                    </div>

                    <div className="hedvig-card-footer">
                      <Link
                        to={card.ctaLink}
                        className="btn btn-navy"
                        style={{
                          padding: '10px 20px',
                          fontSize: '13.5px'
                        }}
                      >
                        <span>{card.ctaText}</span>
                        <span className="icon-nudge"><ArrowRight size={15} color="var(--brass)" /></span>
                      </Link>

                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '6px',
                          fontSize: '12px',
                          fontWeight: 600,
                          color: 'var(--text-muted)'
                        }}
                      >
                        <span>Stage {card.stepNum} of 04</span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
