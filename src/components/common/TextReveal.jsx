import React from 'react';
import { motion } from 'framer-motion';

/**
 * TextReveal Component
 * Subtle staggered entrance animation for headings without 3D tilt or bounce.
 */
export default function TextReveal({
  text = '',
  className = '',
  style = {},
  tag = 'h2',
  delay = 0,
  stagger = 0.035,
  duration = 0.45,
}) {
  const words = text.split(' ');
  const smoothEase = [0.22, 1, 0.36, 1];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: stagger,
        delayChildren: delay,
      },
    },
  };

  const wordVariants = {
    hidden: {
      opacity: 0,
      y: 12,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration,
        ease: smoothEase,
      },
    },
  };

  const MotionTag = motion[tag] || motion.h2;

  return (
    <MotionTag
      className={`text-reveal-container ${className}`}
      style={{
        display: 'inline-flex',
        flexWrap: 'wrap',
        overflow: 'hidden',
        ...style,
      }}
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-30px' }}
    >
      {words.map((word, idx) => (
        <span
          key={`${word}-${idx}`}
          style={{
            display: 'inline-block',
            overflow: 'hidden',
            marginRight: '0.26em',
            lineHeight: 1.25,
          }}
        >
          <motion.span
            variants={wordVariants}
            style={{
              display: 'inline-block',
              willChange: 'transform, opacity',
            }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </MotionTag>
  );
}
