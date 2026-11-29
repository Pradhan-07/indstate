import React from 'react';
import { motion } from 'framer-motion';

/**
 * ScrollReveal component
 * Triggers subtle fade + slide up smoothly when element enters viewport.
 */
export default function ScrollReveal({
  children,
  delay = 0,
  duration = 0.5,
  y = 14,
  x = 0,
  className = '',
  style = {},
  cascade = false,
  staggerDelay = 0.06,
}) {
  const smoothEase = [0.22, 1, 0.36, 1];

  if (cascade) {
    return (
      <motion.div
        className={className}
        style={style}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-40px' }}
        transition={{ staggerChildren: staggerDelay, delayChildren: delay }}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      className={className}
      style={style}
      initial={{ opacity: 0, y, x }}
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{
        duration,
        ease: smoothEase,
        delay,
      }}
    >
      {children}
    </motion.div>
  );
}

/**
 * ScrollRevealItem component - for children inside a cascaded ScrollReveal container.
 */
export function ScrollRevealItem({
  children,
  y = 14,
  x = 0,
  duration = 0.5,
  className = '',
  style = {},
}) {
  const smoothEase = [0.22, 1, 0.36, 1];

  const variants = {
    hidden: { opacity: 0, y, x },
    visible: {
      opacity: 1,
      y: 0,
      x: 0,
      transition: {
        duration,
        ease: smoothEase,
      },
    },
  };

  return (
    <motion.div className={className} style={style} variants={variants}>
      {children}
    </motion.div>
  );
}
