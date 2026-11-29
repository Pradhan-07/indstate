import React from 'react';

/**
 * FooterWordmarkTransition
 * Full-width visual transition rendering the outlined "INDSTATE" wordmark
 * bridging the white page background into the navy footer below.
 */
export default function FooterWordmarkTransition() {
  return (
    <section className="footer-wordmark-section" aria-hidden="true">
      <div className="footer-wordmark-upper">
        <div className="footer-wordmark-text-wrap">
          <span className="footer-wordmark-text">INDSTATE</span>
        </div>
      </div>

      <div className="footer-wordmark-lower" />
    </section>
  );
}
