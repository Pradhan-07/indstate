import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

/**
 * Accordion Component
 * Smooth height + opacity expansion with Deep Navy and Muted Brass styling.
 */
export default function Accordion({ items = [], allowMultiple = false, className = '' }) {
  const [openIndexes, setOpenIndexes] = useState([0]);

  const toggleIndex = (idx) => {
    if (allowMultiple) {
      if (openIndexes.includes(idx)) {
        setOpenIndexes(openIndexes.filter(i => i !== idx));
      } else {
        setOpenIndexes([...openIndexes, idx]);
      }
    } else {
      setOpenIndexes(openIndexes.includes(idx) ? [] : [idx]);
    }
  };

  const smoothEase = [0.22, 1, 0.36, 1];

  return (
    <div className={`accordion-wrapper ${className}`} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
      {items.map((item, idx) => {
        const isOpen = openIndexes.includes(idx);
        return (
          <div
            key={item.id || idx}
            style={{
              background: 'var(--white)',
              border: isOpen ? '1px solid var(--brass)' : '1px solid var(--border-color)',
              borderRadius: 'var(--radius-md)',
              overflow: 'hidden',
              transition: 'border-color 0.22s ease, box-shadow 0.22s ease',
              boxShadow: isOpen ? 'var(--shadow-sm)' : 'var(--shadow-xs)'
            }}
          >
            <button
              type="button"
              onClick={() => toggleIndex(idx)}
              style={{
                width: '100%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '16px 20px',
                textAlign: 'left',
                background: 'transparent',
                cursor: 'pointer',
                gap: '12px'
              }}
              aria-expanded={isOpen}
            >
              <span style={{ fontSize: '15px', fontWeight: 600, color: 'var(--navy)' }}>
                {item.title || item.question}
              </span>
              <motion.div
                animate={{ rotate: isOpen ? 180 : 0 }}
                transition={{ duration: 0.25, ease: smoothEase }}
                style={{ display: 'flex', alignItems: 'center', color: isOpen ? 'var(--brass)' : 'var(--navy)' }}
              >
                <ChevronDown size={18} />
              </motion.div>
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{
                    height: 'auto',
                    opacity: 1,
                    transition: {
                      height: { duration: 0.3, ease: smoothEase },
                      opacity: { duration: 0.22, delay: 0.06, ease: smoothEase }
                    }
                  }}
                  exit={{
                    height: 0,
                    opacity: 0,
                    transition: {
                      opacity: { duration: 0.18 },
                      height: { duration: 0.25, ease: smoothEase }
                    }
                  }}
                  style={{ overflow: 'hidden' }}
                >
                  <div style={{ padding: '14px 20px 18px 20px', fontSize: '14px', color: 'var(--text-body)', lineHeight: 1.6, borderTop: '1px solid var(--border-light)' }}>
                    {item.content || item.answer}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
