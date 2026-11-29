import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ShieldCheck, Award, Phone, MessageSquare, ArrowRight } from 'lucide-react';
import { INITIAL_AGENTS } from '../../data/initialAgents';
import ScrollReveal from '../common/ScrollReveal';
import { triggerCallNotification } from '../../services/leadNotificationService';

export default function AgentShowcase() {
  const [hoveredId, setHoveredId] = useState(null);
  const topAgents = INITIAL_AGENTS.slice(0, 4);
  const smoothEase = [0.22, 1, 0.36, 1];

  return (
    <section style={{ padding: '76px 0', background: 'var(--bg-tint-subtle)' }}>
      <div className="container">
        <ScrollReveal y={14} duration={0.5}>
          <div className="section-header">
            <h2 className="section-title">Meet Our Certified Real Estate Agents</h2>
            <p className="section-subtitle">
              Every advisor on INDSTATE holds an active State RERA registration and adheres to strict code of ethical conduct.
            </p>
          </div>
        </ScrollReveal>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 250px), 1fr))',
            gap: 'clamp(14px, 3vw, 24px)',
            marginBottom: '40px'
          }}
        >
          {topAgents.map((agent, idx) => {
            const isHovered = hoveredId === agent.id;
            return (
              <motion.div
                key={agent.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.45, ease: smoothEase, delay: idx * 0.06 }}
              >
                <div
                  onMouseEnter={() => setHoveredId(agent.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  style={{
                    background: 'var(--white)',
                    borderRadius: 'var(--radius-lg)',
                    border: isHovered ? '1px solid var(--brass)' : '1px solid var(--border-color)',
                    padding: 'clamp(18px, 3.5vw, 24px)',
                    textAlign: 'center',
                    boxShadow: isHovered ? 'var(--shadow-md)' : 'var(--shadow-xs)',
                    transition: 'box-shadow 180ms ease, border-color 180ms ease',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    height: '100%'
                  }}
                >
                  {/* Avatar with Verified Badge */}
                  <div style={{ position: 'relative', marginBottom: '16px' }}>
                    <img
                      src={agent.avatar}
                      alt={agent.name}
                      style={{
                        width: '88px',
                        height: '88px',
                        borderRadius: '50%',
                        objectFit: 'cover',
                        border: '2px solid var(--brass)'
                      }}
                    />
                    <span
                      style={{
                        position: 'absolute',
                        bottom: '0',
                        right: '0',
                        background: 'var(--navy)',
                        color: 'var(--brass)',
                        borderRadius: '50%',
                        width: '26px',
                        height: '26px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        border: '2px solid var(--white)'
                      }}
                      title="RERA Certified Agent"
                    >
                      <ShieldCheck size={14} />
                    </span>
                  </div>

                  <h4 style={{ fontSize: '18px', color: 'var(--navy)', marginBottom: '4px' }}>
                    <Link to={`/agent/${agent.id}`} style={{ color: isHovered ? 'var(--brass)' : 'inherit', transition: 'color 0.2s ease' }}>
                      {agent.name}
                    </Link>
                  </h4>
                  <span style={{ fontSize: '12.5px', color: 'var(--text-muted)', marginBottom: '10px' }}>
                    {agent.title} • {agent.agency}
                  </span>

                  {/* Rating */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '5px', color: 'var(--navy)', fontSize: '13px', fontWeight: 600, marginBottom: '12px' }}>
                    <Award size={14} color="var(--brass)" />
                    <span>{agent.rating} / 5 ({agent.reviewCount} Reviews)</span>
                  </div>

                  {/* RERA ID */}
                  <div
                    style={{
                      background: 'var(--bg-tint-subtle)',
                      color: 'var(--navy)',
                      border: '1px solid var(--border-color)',
                      fontSize: '11.5px',
                      fontWeight: 600,
                      padding: '4px 10px',
                      borderRadius: 'var(--radius-sm)',
                      marginBottom: '16px'
                    }}
                  >
                    {agent.reraAgentId.split(' ')[0]}
                  </div>

                  <p style={{ fontSize: '12.5px', color: 'var(--text-muted)', lineHeight: 1.55, marginBottom: '18px', flexGrow: 1 }}>
                    Specializes in: {agent.operatingAreas.slice(0, 3).join(', ')} ({agent.city})
                  </p>

                  {/* Action Buttons */}
                  <div style={{ display: 'flex', gap: '8px', width: '100%' }}>
                    <a
                      href={`tel:${agent.phone.replace(/\s/g, '')}`}
                      onClick={() => {
                        triggerCallNotification({
                          source: 'Agent Showcase: Call Button',
                          context: `User clicked Call button for Agent: ${agent.name} (${agent.phone}, ${agent.city})`
                        });
                      }}
                      className="btn btn-outline btn-sm"
                      style={{ flex: 1, padding: '8px 0' }}
                      title="Direct Phone Call"
                    >
                      <Phone size={14} color="var(--navy)" />
                      <span>Call</span>
                    </a>
                    <a
                      href={`https://wa.me/${agent.whatsapp}?text=${encodeURIComponent(`Namaste ${agent.name}, I found your profile on INDSTATE and wish to discuss properties in ${agent.city}.`)}`}
                      target="_blank"
                      rel="noreferrer"
                      onClick={() => {
                        triggerCallNotification({
                          source: 'Agent Showcase: WhatsApp Chat Button',
                          context: `User clicked WhatsApp chat button for Agent: ${agent.name} (${agent.city})`
                        });
                      }}
                      className="btn btn-primary btn-sm"
                      style={{ flex: 1, padding: '8px 0' }}
                      title="Chat on WhatsApp"
                    >
                      <MessageSquare size={14} color="var(--white)" />
                      <span>Chat</span>
                    </a>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        <ScrollReveal y={12} duration={0.45} delay={0.12}>
          <div style={{ textAlign: 'center' }}>
            <Link to="/agents" className="btn btn-outline btn-lg" style={{ maxWidth: '100%', whiteSpace: 'normal', textAlign: 'center' }}>
              <span>View All Verified Indian Real Estate Agents</span>
              <ArrowRight size={17} color="var(--navy)" style={{ flexShrink: 0 }} />
            </Link>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
