import React, { useState, useEffect } from 'react';
import { ShieldCheck, Quote, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import ScrollReveal from '../common/ScrollReveal';

export default function Testimonials() {
  const reviews = [
    {
      id: 1,
      name: 'Siddharth & Ananya Roy',
      role: 'Homebuyers in Whitefield, Bengaluru',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
      rating: 5,
      city: 'Bengaluru, Karnataka',
      comment: "We relocated from Singapore to Bengaluru and were terrified of super built-up scams. INDSTATE's explicit RERA carpet area breakdown gave us 100% confidence. Our agent Pooja arranged virtual walkthroughs and clear title verification."
    },
    {
      id: 2,
      name: 'Col. Sanjeev Bakshi (Retd.)',
      role: 'Villa Owner in Dehradun & Buyer in Pune',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
      rating: 5,
      city: 'Pune, Maharashtra',
      comment: "The Hinglish AI assistant was surprisingly intelligent! I typed 'Pune me Hinjawadi ke paas 2BHK flat chahiye' and within 2 seconds it curated genuine RERA projects and connected me to Aditya. Zero hassle."
    },
    {
      id: 3,
      name: 'Rohit & Natasha Khandelwal',
      role: 'Luxury Penthouse Buyers in Worli, Mumbai',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
      rating: 5,
      city: 'Mumbai, Maharashtra',
      comment: 'The side-by-side property comparison tool saved us weeks of spreadsheets. We compared Lodha World View with another sea-facing tower on price/sqft, carpet area, and stamp duty before final registration.'
    },
    {
      id: 4,
      name: 'Dr. Kavitha Sundaram',
      role: 'NRI Investor, Gachibowli High-Street',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80',
      rating: 5,
      city: 'Hyderabad, Telangana',
      comment: 'Purchasing commercial office space from Dubai seemed daunting until I used INDSTATE. The rental yield calculator, RERA verification certificate, and escrow status were right there on the listing page.'
    },
    {
      id: 5,
      name: 'Vikram & Shweta Bhatia',
      role: '3 BHK Homeowners in Sector 150, Noida',
      avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=200&q=80',
      rating: 5,
      city: 'Noida, Delhi NCR',
      comment: 'We saved ₹2.8 Lakhs in brokerage fees using the Direct Owner filter. Scheduled an escorted physical inspection on Sunday, met the builder directly, and secured a bank loan through HDFC with zero hassle.'
    }
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const smoothEase = [0.22, 1, 0.36, 1];

  useEffect(() => {
    const timer = setInterval(() => {
      setDirection(1);
      setCurrentIndex((prev) => (prev + 1) % reviews.length);
    }, 5000);

    return () => clearInterval(timer);
  }, [reviews.length]);

  const handleNext = () => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % reviews.length);
  };

  const handlePrev = () => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + reviews.length) % reviews.length);
  };

  const variants = {
    enter: (dir) => ({
      x: dir > 0 ? 40 : -40,
      opacity: 0
    }),
    center: {
      x: 0,
      opacity: 1,
      transition: {
        x: { duration: 0.55, ease: smoothEase },
        opacity: { duration: 0.45, ease: 'easeOut' }
      }
    },
    exit: (dir) => ({
      x: dir < 0 ? 40 : -40,
      opacity: 0,
      transition: {
        x: { duration: 0.45, ease: smoothEase },
        opacity: { duration: 0.35, ease: 'easeIn' }
      }
    })
  };

  const currentReview = reviews[currentIndex];

  return (
    <section style={{ padding: '76px 0', background: 'var(--white)', overflow: 'hidden' }}>
      <div className="container">
        <ScrollReveal y={14} duration={0.5}>
          <div className="section-header">
            <h2 className="section-title">Loved by 50,000+ Indian Families</h2>
            <p className="section-subtitle">
              Hear from genuine homebuyers, NRI investors, and tenants who found their dream addresses through INDSTATE.
            </p>
          </div>
        </ScrollReveal>

        <div style={{ maxWidth: '840px', margin: '0 auto', position: 'relative' }}>
          <div style={{ position: 'relative', minHeight: '290px', display: 'flex', alignItems: 'center' }}>
            <AnimatePresence initial={false} custom={direction} mode="wait">
              <motion.div
                key={currentIndex}
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                style={{
                  width: '100%',
                  background: 'var(--bg-tint-subtle)',
                  padding: 'clamp(22px, 4.5vw, 40px)',
                  borderRadius: 'var(--radius-lg)',
                  border: '1px solid var(--border-color)',
                  borderLeft: '3px solid var(--brass)',
                  boxShadow: 'var(--shadow-sm)',
                  position: 'relative'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                  <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', padding: '4px 10px', borderRadius: 'var(--radius-sm)', background: 'var(--white)', border: '1px solid var(--border-color)', fontSize: '12px', fontWeight: 600, color: 'var(--navy)' }}>
                    <ShieldCheck size={14} color="var(--brass)" />
                    <span>Verified Buyer • {currentReview.rating}.0 / 5</span>
                  </div>
                  <div style={{ color: 'var(--brass)', opacity: 0.7 }}>
                    <Quote size={24} />
                  </div>
                </div>

                <p style={{
                  fontStyle: 'italic',
                  fontSize: 'clamp(15px, 2.5vw, 18px)',
                  lineHeight: 1.65,
                  color: 'var(--navy)',
                  marginBottom: '22px',
                  fontFamily: 'var(--font-serif)',
                  fontWeight: 500
                }}>
                  "{currentReview.comment}"
                </p>

                <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                  <img
                    src={currentReview.avatar}
                    alt={currentReview.name}
                    style={{
                      width: '52px',
                      height: '52px',
                      borderRadius: '50%',
                      objectFit: 'cover',
                      border: '2px solid var(--brass)'
                    }}
                  />
                  <div>
                    <h4 style={{ fontSize: '16px', color: 'var(--navy)', fontWeight: 600 }}>
                      {currentReview.name}
                    </h4>
                    <span style={{ fontSize: '13px', color: 'var(--text-muted)' }}>
                      {currentReview.role} • <strong style={{ color: 'var(--navy)', fontWeight: 600 }}>{currentReview.city}</strong>
                    </span>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation Controls */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '26px', padding: '0 4px' }}>
            <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
              {reviews.map((rev, idx) => (
                <button
                  key={rev.id}
                  type="button"
                  onClick={() => {
                    setDirection(idx >= currentIndex ? 1 : -1);
                    setCurrentIndex(idx);
                  }}
                  style={{
                    width: idx === currentIndex ? '26px' : '8px',
                    height: '6px',
                    borderRadius: '4px',
                    background: idx === currentIndex ? 'var(--brass)' : 'color-mix(in srgb, var(--navy) 20%, transparent)',
                    border: 'none',
                    padding: 0,
                    cursor: 'pointer',
                    transition: 'all 0.28s var(--ease-smooth)'
                  }}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>

            <div style={{ display: 'flex', gap: '8px' }}>
              <button
                type="button"
                onClick={handlePrev}
                className="btn btn-outline"
                style={{
                  width: '40px',
                  height: '40px',
                  padding: 0,
                  borderRadius: 'var(--radius-md)'
                }}
                aria-label="Previous testimonial"
              >
                <ChevronLeft size={19} color="var(--navy)" />
              </button>

              <button
                type="button"
                onClick={handleNext}
                className="btn btn-outline"
                style={{
                  width: '40px',
                  height: '40px',
                  padding: 0,
                  borderRadius: 'var(--radius-md)'
                }}
                aria-label="Next testimonial"
              >
                <ChevronRight size={19} color="var(--navy)" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
