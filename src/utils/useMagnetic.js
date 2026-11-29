import { useRef } from 'react';

/**
 * Magnetic effect disabled — preserves normal pointer stability.
 */
export default function useMagnetic() {
  const ref = useRef(null);
  return { ref, position: { x: 0, y: 0 } };
}
