import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Calendar, ArrowRight } from 'lucide-react';
import { BLOG_POSTS } from '../../data/blogPosts';
import ScrollReveal from '../common/ScrollReveal';

export default function BlogPreview() {
  const [hoveredId, setHoveredId] = useState(null);
  const posts = BLOG_POSTS.slice(0, 3);
  const smoothEase = [0.22, 1, 0.36, 1];

  return (
    <section style={{ padding: '76px 0', background: 'var(--bg-tint-subtle)' }}>
      <div className="container">
        <ScrollReveal y={14} duration={0.5}>
          <div className="section-header">
            <h2 className="section-title">Updates From Our Real Estate Blog</h2>
            <p className="section-subtitle">
              Stay ahead with authoritative analysis on RERA legal rights, RBI monetary policy, and high-growth Indian property corridors.
            </p>
          </div>
        </ScrollReveal>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))',
            gap: '24px',
            marginBottom: '40px'
          }}
        >
          {posts.map((post, idx) => {
            const isHovered = hoveredId === post.id;
            return (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.45, ease: smoothEase, delay: idx * 0.06 }}
              >
                <article
                  onMouseEnter={() => setHoveredId(post.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  style={{
                    background: 'var(--white)',
                    borderRadius: 'var(--radius-lg)',
                    overflow: 'hidden',
                    border: isHovered ? '1px solid var(--brass)' : '1px solid var(--border-color)',
                    boxShadow: isHovered ? 'var(--shadow-md)' : 'var(--shadow-xs)',
                    transition: 'box-shadow 180ms ease, border-color 180ms ease',
                    display: 'flex',
                    flexDirection: 'column',
                    height: '100%'
                  }}
                >
                  <Link to={`/blog/${post.slug}`} style={{ display: 'block', height: '215px', overflow: 'hidden' }}>
                    <img
                      src={post.image}
                      alt={post.title}
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        transform: isHovered ? 'scale(1.04)' : 'scale(1)',
                        transition: 'transform 0.45s var(--ease-smooth)'
                      }}
                    />
                  </Link>

                  <div style={{ padding: '22px', display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px', gap: '8px' }}>
                      <span
                        style={{
                          background: 'var(--bg-tint-subtle)',
                          color: 'var(--navy)',
                          border: '1px solid var(--border-color)',
                          borderLeft: '2px solid var(--brass)',
                          fontSize: '11.5px',
                          fontWeight: 600,
                          padding: '3px 9px',
                          borderRadius: 'var(--radius-sm)'
                        }}
                      >
                        {post.category}
                      </span>
                      <span style={{ fontSize: '12px', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                        <Calendar size={13} color="var(--navy)" />
                        {post.date}
                      </span>
                    </div>

                    <h3 style={{ fontSize: '18px', color: 'var(--navy)', marginBottom: '10px', lineHeight: 1.4 }}>
                      <Link to={`/blog/${post.slug}`} style={{ color: isHovered ? 'var(--brass)' : 'inherit', transition: 'color 0.2s ease' }}>
                        {post.title}
                      </Link>
                    </h3>

                    <p style={{ fontSize: '13.5px', color: 'var(--text-muted)', lineHeight: 1.6, marginBottom: '20px', flexGrow: 1 }}>
                      {post.excerpt}
                    </p>

                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '14px', borderTop: '1px solid var(--border-light)' }}>
                      <span style={{ fontSize: '12.5px', fontWeight: 500, color: 'var(--navy)' }}>
                        By {post.author}
                      </span>
                      <Link
                        to={`/blog/${post.slug}`}
                        style={{
                          fontSize: '13px',
                          fontWeight: 600,
                          color: 'var(--navy)',
                          borderBottom: '1.5px solid var(--brass)',
                          paddingBottom: '1px',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '4px'
                        }}
                      >
                        Read Guide <ArrowRight size={14} color="var(--brass)" />
                      </Link>
                    </div>
                  </div>
                </article>
              </motion.div>
            );
          })}
        </div>

        <ScrollReveal y={12} duration={0.45} delay={0.12}>
          <div style={{ textAlign: 'center' }}>
            <Link to="/blog" className="btn btn-outline btn-lg" style={{ maxWidth: '100%', whiteSpace: 'normal', textAlign: 'center' }}>
              <span>Explore All Indian Real Estate Guides</span>
              <ArrowRight size={17} color="var(--navy)" style={{ flexShrink: 0 }} />
            </Link>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
