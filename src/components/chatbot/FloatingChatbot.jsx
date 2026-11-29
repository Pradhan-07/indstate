import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X, Send, Phone,
  ExternalLink, ThumbsUp, ThumbsDown, HelpCircle,
  MessageCircle, RotateCcw, Search, CheckCircle
} from 'lucide-react';
import { useChatbot } from '../../context/ChatbotContext';
import { formatIndianPrice } from '../../utils/currencyFormatter';
import { Link } from 'react-router-dom';
import ChatbotOrbAvatar from './ChatbotOrbAvatar';
import { triggerCallNotification } from '../../services/leadNotificationService';

const DEFAULT_QUICK_REPLIES = [
  'Buy Property',
  'Rent Property',
  'PG/Co-living',
  'List My Property',
  'Talk to Agent'
];

const PROACTIVE_CHIPS = [
  { label: 'Flat / Home', query: 'Mujhe verified flat ya ghar dekhna hai' },
  { label: 'Rent / PG', query: 'Rent par flat ya PG dekhna hai' },
  { label: 'RERA Status', query: 'RERA verification aur registered projects check karne hain' },
  { label: 'Home Loan', query: 'Home loan eligibility aur EMI calculate karni hai' }
];

const PROACTIVE_TOOLTIP_MESSAGES = {
  mixed: [
    'Hey! How can I help you?',
    'Kya dhoondh rahe hain? Main madad karoon?',
    'Looking for a home? Ask me anything',
    'Koi property dhundh rahe hain? Poochiye!',
    'Looking for a verified home? Ask me anything',
    'Check RERA status of any project',
    'Need help with home loan or EMI?'
  ],
  hinglish: [
    'Hey! How can I help you?',
    'Kya dhoondh rahe hain? Main madad karoon?',
    'Koi property dhundh rahe hain? Poochiye!',
    'Ghar dhundh rahe hain? Main help karoon?',
    'RERA verified flats dekhna chahte hain?',
    'Namaste! Kaise madad kar sakta hoon?',
    'Home loan ya EMI calculation me help chahiye?'
  ],
  en: [
    'Hey! How can I help you?',
    'What are you looking for? Let me help!',
    'Looking for a home? Ask me anything',
    'Need help finding verified properties?',
    'Check RERA status of any project',
    'Need help with home loan or EMI?',
    'Search verified properties across India'
  ]
};

const STORAGE_DISMISS_COUNT_KEY = 'indstate_chatbot_dismiss_count_v2';

export default function FloatingChatbot() {
  const {
    isOpen,
    setIsOpen,
    toggleChat,
    markInteracted,
    messages,
    sendMessage,
    isTyping,
    unreadCount,
    detectedLang,
    resetChat,
    conversationState,
    clearConversationMemory,
    captureLead,
    recordFeedback
  } = useChatbot();

  const [input, setInput] = useState('');
  const [showLeadModal, setShowLeadModal] = useState(false);
  const [leadForm, setLeadForm] = useState({
    name: '',
    phone: '',
    city: 'Mumbai',
    budget: '₹50 Lakh - ₹1 Cr',
    intent: 'Buying Home'
  });
  const [leadSubmitted, setLeadSubmitted] = useState(false);

  const [showTooltip, setShowTooltip] = useState(false);
  const [tooltipIdx, setTooltipIdx] = useState(-1);

  const messagesEndRef = useRef(null);

  useEffect(() => {
    try {
      sessionStorage.removeItem(STORAGE_DISMISS_COUNT_KEY);
      sessionStorage.removeItem('indstate_chatbot_interacted_v2');
    } catch {
      // ignore
    }
  }, []);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isTyping, isOpen]);

  // Keep the 5-second proactive popup cadence
  useEffect(() => {
    if (isOpen) {
      setShowTooltip(false);
      return;
    }

    let showTimer = null;
    let dismissTimer = null;
    let isCancelled = false;

    const scheduleNextPopup = (delayMs) => {
      showTimer = setTimeout(() => {
        if (isCancelled || isOpen) return;

        setTooltipIdx(prev => prev + 1);
        setShowTooltip(true);

        dismissTimer = setTimeout(() => {
          if (isCancelled) return;
          setShowTooltip(false);

          if (!isOpen) {
            scheduleNextPopup(7000);
          }
        }, 6000);
      }, delayMs);
    };

    // ~5 seconds from page load (2.5s intro + 2.2s delay)
    scheduleNextPopup(2200);

    return () => {
      isCancelled = true;
      if (showTimer) clearTimeout(showTimer);
      if (dismissTimer) clearTimeout(dismissTimer);
    };
  }, [isOpen]);

  const handleSend = (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    sendMessage(input);
    setInput('');
  };

  const handleQuickReply = (text) => {
    sendMessage(text);
  };

  const handleTooltipClick = () => {
    markInteracted();
    setShowTooltip(false);
    setIsOpen(true);
  };

  const handleChipClick = (e, query) => {
    e.stopPropagation();
    markInteracted();
    setShowTooltip(false);
    setIsOpen(true);
    sendMessage(query);
  };

  const handleDismissTooltip = (e) => {
    e.stopPropagation();
    setShowTooltip(false);
  };

  const handleLeadSubmit = (e) => {
    e.preventDefault();
    captureLead(leadForm);
    setLeadSubmitted(true);
    setTimeout(() => {
      setShowLeadModal(false);
      setLeadSubmitted(false);
      sendMessage(
        detectedLang === 'hinglish'
          ? `Dhanyawad! Maine ${leadForm.name} ke liye callback details save kar li hain. RERA advisor aapko 30 minute me call karenge.`
          : `Thank you! I have confirmed your request for ${leadForm.name}. A certified RERA advisor will call you within 30 minutes.`
      );
    }, 1200);
  };

  const activeMessageList = detectedLang === 'hinglish'
    ? PROACTIVE_TOOLTIP_MESSAGES.hinglish
    : PROACTIVE_TOOLTIP_MESSAGES.mixed;
  const currentTooltipMessage = activeMessageList[Math.max(0, tooltipIdx) % activeMessageList.length];

  return (
    <>
      {/* Proactive 5-Second Speech Bubble Tooltip */}
      <AnimatePresence>
        {!isOpen && showTooltip && (
          <motion.div
            className="chatbot-proactive-bubble"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 6 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={handleTooltipClick}
            role="button"
            tabIndex={0}
            aria-label="Chat assistant suggestion"
          >
            <div className="bubble-header">
              <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--brass)', flexShrink: 0 }} />
              <p className="bubble-text">
                {currentTooltipMessage}
              </p>
              <button
                type="button"
                className="bubble-close"
                onClick={handleDismissTooltip}
                aria-label="Dismiss suggestion"
              >
                <X size={13} />
              </button>
            </div>

            <div className="bubble-chips">
              {PROACTIVE_CHIPS.map(chip => (
                <button
                  key={chip.label}
                  type="button"
                  className="bubble-chip"
                  onClick={(e) => handleChipClick(e, chip.query)}
                >
                  {chip.label}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Glossy Chrome Orb Trigger Button */}
      <button
        type="button"
        className="chatbot-floating-btn"
        onClick={toggleChat}
        aria-label={isOpen ? 'Close INDSTATE Assistant' : 'Open INDSTATE Assistant'}
      >
        <ChatbotOrbAvatar size={62} unreadCount={isOpen ? 0 : unreadCount} />
      </button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="chat-window"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 14 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Header */}
            <div className="chat-header">
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <ChatbotOrbAvatar size={36} unreadCount={0} />
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <strong style={{ fontSize: '15px', fontWeight: 600, fontFamily: 'var(--font-display)' }}>INDSTATE Assistant</strong>
                    <span className="chat-lang-indicator">
                      {detectedLang === 'hinglish' ? 'Hinglish' : 'English'}
                    </span>
                  </div>
                  <span style={{ fontSize: '11.5px', color: 'var(--text-on-navy)', display: 'flex', alignItems: 'center', gap: '5px' }}>
                    <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--brass)', display: 'inline-block' }} />
                    Property Guide & Instant Search
                  </span>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                <button
                  onClick={resetChat}
                  style={{ color: 'var(--text-on-navy)', padding: '6px' }}
                  title="Restart Chat"
                >
                  <RotateCcw size={15} />
                </button>
                <button
                  onClick={toggleChat}
                  style={{ color: 'var(--text-on-navy)', padding: '6px' }}
                  aria-label="Close Chat"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            {/* Quick-Reply Intents Bar */}
            <div
              style={{
                padding: '8px 12px',
                background: 'var(--white)',
                borderBottom: '1px solid var(--border-light)',
                display: 'flex',
                gap: '6px',
                overflowX: 'auto',
                whiteSpace: 'nowrap'
              }}
            >
              {DEFAULT_QUICK_REPLIES.map(qr => (
                <button
                  key={qr}
                  onClick={() => handleQuickReply(qr)}
                  style={{
                    background: 'var(--bg-tint-subtle)',
                    border: '1px solid var(--border-color)',
                    borderRadius: 'var(--radius-sm)',
                    padding: '4px 10px',
                    fontSize: '11.5px',
                    fontWeight: 500,
                    color: 'var(--navy)',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease'
                  }}
                >
                  {qr}
                </button>
              ))}
            </div>

            {/* Active Conversation Memory Bar */}
            {Boolean(conversationState?.location?.city || conversationState?.budget_max || conversationState?.bhk) && (
              <div
                style={{
                  padding: '6px 12px',
                  background: 'var(--bg-brass-tint)',
                  borderBottom: '1px solid var(--border-brass)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  fontSize: '11.5px',
                  color: 'var(--navy)'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  <Search size={12} color="var(--brass)" />
                  <span style={{ fontWeight: 600, color: 'var(--navy)' }}>Search Memory:</span>
                  <span style={{ color: 'var(--text-body)' }}>
                    {[
                      conversationState?.location?.city,
                      conversationState?.raw_budget_str || (conversationState?.budget_max ? `₹${(conversationState.budget_max / 100000).toFixed(0)}L` : null),
                      conversationState?.bhk ? `${conversationState.bhk} BHK` : null,
                      conversationState?.purpose
                    ].filter(Boolean).join(' • ')}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={clearConversationMemory}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: 'var(--text-muted)',
                    fontSize: '11px',
                    fontWeight: 600,
                    cursor: 'pointer',
                    padding: '2px 4px',
                    borderRadius: '4px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '2px',
                    flexShrink: 0
                  }}
                  title="Reset Search Memory"
                >
                  <X size={10} /> Reset
                </button>
              </div>
            )}

            {/* Messages Stream */}
            <div className="chat-messages-container">
              {messages.map((msg) => (
                <div key={msg.id} style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  <div className={`chat-bubble ${msg.sender}`}>
                    <div style={{ whiteSpace: 'pre-line' }}>{msg.text}</div>

                    {msg.properties && msg.properties.length > 0 && (
                      <div style={{ marginTop: '12px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                        {msg.properties.map(p => (
                          <div
                            key={p.id}
                            style={{
                              background: 'var(--white)',
                              border: '1px solid var(--border-color)',
                              borderRadius: 'var(--radius-md)',
                              padding: '8px',
                              display: 'flex',
                              gap: '10px',
                              boxShadow: 'var(--shadow-xs)'
                            }}
                          >
                            <img
                              src={p.images?.[0]}
                              alt={p.title}
                              style={{ width: '68px', height: '62px', objectFit: 'cover', borderRadius: 'var(--radius-sm)', flexShrink: 0 }}
                            />
                            <div style={{ flexGrow: 1, minWidth: 0 }}>
                              <div style={{ fontSize: '12.5px', fontWeight: 600, color: 'var(--navy)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                                {p.title}
                              </div>
                              <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>
                                {p.locality}, {p.city}
                              </div>
                              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginTop: '2px', flexWrap: 'wrap' }}>
                                <span style={{ fontSize: '10.5px', background: 'var(--bg-tint-subtle)', border: '1px solid var(--border-light)', padding: '1px 5px', borderRadius: '4px', fontWeight: 500, color: 'var(--navy)' }}>
                                  {p.bhk} BHK {p.propertyType || 'Apartment'}
                                </span>
                                {p.isReraVerified && (
                                  <span style={{ fontSize: '10.5px', color: 'var(--navy)', fontWeight: 600 }}>
                                    ✓ RERA
                                  </span>
                                )}
                                {p.possessionStatus && (
                                  <span style={{ fontSize: '10.5px', color: 'var(--text-muted)' }}>
                                    • {p.possessionStatus}
                                  </span>
                                )}
                              </div>
                              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '4px' }}>
                                <strong style={{ fontSize: '13.5px', color: 'var(--navy)', fontWeight: 600, borderBottom: '1.5px solid var(--brass)' }}>
                                  {formatIndianPrice(p.price, p.purpose === 'Rent')}
                                </strong>
                                <Link
                                  to={`/property/${p.id}`}
                                  onClick={toggleChat}
                                  style={{ fontSize: '11.5px', color: 'var(--navy)', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '3px' }}
                                >
                                  View Property <ExternalLink size={10} color="var(--brass)" />
                                </Link>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Fallback / Human Advisor Handoff Card */}
                    {(msg.fallback || msg.type === 'human_handoff') && (
                      <div
                        style={{
                          marginTop: '12px',
                          background: 'var(--bg-tint-subtle)',
                          border: '1px solid var(--border-color)',
                          borderRadius: 'var(--radius-md)',
                          padding: '12px'
                        }}
                      >
                        <div style={{ fontSize: '12.5px', fontWeight: 600, color: 'var(--navy)', marginBottom: '6px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                          <HelpCircle size={14} color="var(--brass)" />
                          <span>Connect with Verified RERA Advisor</span>
                        </div>
                        <p style={{ fontSize: '11.5px', color: 'var(--text-muted)', marginBottom: '10px', lineHeight: 1.45 }}>
                          Direct communication with an audited property expert across your selected city.
                        </p>
                        <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                          <a
                            href={`https://wa.me/916207211360?text=${encodeURIComponent(`Namaste INDSTATE team, I have a property query: "${msg.queryRef || 'Real estate assistance'}"`)}`}
                            target="_blank"
                            rel="noreferrer"
                            onClick={() => {
                              triggerCallNotification({
                                source: 'Chatbot: WhatsApp Advisor CTA',
                                context: `User clicked WhatsApp Advisor button for query: "${msg.queryRef || 'Real estate assistance'}"`
                              });
                            }}
                            className="btn btn-outline btn-sm"
                            style={{ fontSize: '11.5px', padding: '6px 12px' }}
                          >
                            <MessageCircle size={13} color="var(--navy)" />
                            <span>WhatsApp Advisor</span>
                          </a>
                          <button
                            type="button"
                            onClick={() => setShowLeadModal(true)}
                            className="btn btn-navy btn-sm"
                            style={{ fontSize: '11.5px', padding: '6px 12px' }}
                          >
                            <Phone size={12} color="var(--brass)" />
                            <span>Request Callback</span>
                          </button>
                        </div>
                      </div>
                    )}

                    {/* Timestamp */}
                    <span
                      style={{
                        display: 'block',
                        fontSize: '10.5px',
                        color: msg.sender === 'user' ? 'var(--text-on-navy-muted)' : 'var(--text-muted)',
                        marginTop: '4px',
                        textAlign: 'right'
                      }}
                    >
                      {msg.timestamp}
                    </span>
                  </div>

                  {/* Feedback Loop */}
                  {msg.sender === 'bot' && (
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', paddingLeft: '4px' }}>
                      <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Helpful?</span>
                      <button
                        type="button"
                        onClick={() => recordFeedback(msg.id, true, msg.queryRef, msg.text)}
                        style={{
                          background: msg.feedback === 'up' ? 'var(--bg-tint)' : 'transparent',
                          border: msg.feedback === 'up' ? '1px solid var(--brass)' : '1px solid transparent',
                          color: 'var(--navy)',
                          padding: '2px 6px',
                          borderRadius: '4px',
                          cursor: 'pointer',
                          display: 'inline-flex',
                          alignItems: 'center'
                        }}
                        title="Yes, helpful"
                      >
                        <ThumbsUp size={11} />
                      </button>
                      <button
                        type="button"
                        onClick={() => recordFeedback(msg.id, false, msg.queryRef, msg.text)}
                        style={{
                          background: msg.feedback === 'down' ? 'var(--bg-tint)' : 'transparent',
                          border: msg.feedback === 'down' ? '1px solid var(--navy)' : '1px solid transparent',
                          color: 'var(--navy)',
                          padding: '2px 6px',
                          borderRadius: '4px',
                          cursor: 'pointer',
                          display: 'inline-flex',
                          alignItems: 'center'
                        }}
                        title="Not helpful"
                      >
                        <ThumbsDown size={11} />
                      </button>
                      {msg.feedback && (
                        <span style={{ fontSize: '10.5px', color: 'var(--navy)', fontWeight: 600 }}>
                          ✓ Feedback recorded
                        </span>
                      )}
                    </div>
                  )}

                  {/* Quick Reply Chips */}
                  {msg.quickReplies && msg.quickReplies.length > 0 && (
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginTop: '4px' }}>
                      {msg.quickReplies.map((qr, idx) => (
                        <button
                          key={idx}
                          onClick={() => handleQuickReply(qr)}
                          style={{
                            background: 'var(--white)',
                            border: '1px solid var(--border-color)',
                            borderBottom: '1.5px solid var(--brass)',
                            color: 'var(--navy)',
                            padding: '4px 10px',
                            borderRadius: 'var(--radius-sm)',
                            fontSize: '11.5px',
                            fontWeight: 500,
                            cursor: 'pointer',
                            boxShadow: 'var(--shadow-xs)',
                            transition: 'all 0.2s ease'
                          }}
                        >
                          {qr}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ))}

              {isTyping && (
                <div className="chat-bubble bot" style={{ display: 'flex', alignItems: 'center', gap: '4px', width: 'fit-content' }}>
                  <span style={{ fontSize: '11.5px', color: 'var(--text-muted)' }}>Retrieving verified knowledge</span>
                  <span style={{ display: 'inline-flex', gap: '3px', marginLeft: '4px' }}>
                    <span style={{ width: '4px', height: '4px', borderRadius: '50%', background: 'var(--brass)', animation: 'pulse 1s infinite' }} />
                    <span style={{ width: '4px', height: '4px', borderRadius: '50%', background: 'var(--brass)', animation: 'pulse 1s infinite 0.2s' }} />
                    <span style={{ width: '4px', height: '4px', borderRadius: '50%', background: 'var(--brass)', animation: 'pulse 1s infinite 0.4s' }} />
                  </span>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Input Form */}
            <form onSubmit={handleSend} className="chat-input-area">
              <input
                type="text"
                placeholder={detectedLang === 'hinglish' ? 'Sawal likhein (e.g. Pune me 2BHK flat chahiye)...' : 'Ask about properties, RERA, loans, rent...'}
                value={input}
                onChange={e => setInput(e.target.value)}
                className="chat-input"
              />
              <button
                type="submit"
                className="btn btn-primary"
                style={{ borderRadius: 'var(--radius-md)', padding: '10px 14px' }}
                disabled={!input.trim()}
              >
                <Send size={15} color="var(--white)" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Lead Capture Modal inside Chat */}
      {showLeadModal && (
        <div className="modal-overlay" onClick={() => setShowLeadModal(false)}>
          <div
            className="modal-content"
            onClick={e => e.stopPropagation()}
            style={{ maxWidth: '420px', padding: '28px' }}
          >
            <button
              onClick={() => setShowLeadModal(false)}
              style={{ position: 'absolute', top: '16px', right: '16px', color: 'var(--navy)' }}
            >
              <X size={18} />
            </button>

            {leadSubmitted ? (
              <div style={{ textAlign: 'center', padding: '20px 0' }}>
                <CheckCircle size={44} color="var(--brass)" style={{ margin: '0 auto 12px auto' }} />
                <h3 style={{ fontSize: '20px', color: 'var(--navy)' }}>Callback Scheduled!</h3>
                <p style={{ fontSize: '13.5px', color: 'var(--text-muted)', marginTop: '8px' }}>
                  Our verified property advisor will connect with you within 30 minutes.
                </p>
              </div>
            ) : (
              <div>
                <h3 style={{ fontSize: '19px', color: 'var(--navy)', marginBottom: '6px' }}>
                  Connect with a Property Advisor
                </h3>
                <p style={{ fontSize: '12.5px', color: 'var(--text-muted)', marginBottom: '16px' }}>
                  Share your preferred city and budget. A verified advisor will contact you with RERA-checked listings.
                </p>

                <form onSubmit={handleLeadSubmit}>
                  <div style={{ marginBottom: '12px' }}>
                    <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, marginBottom: '4px', color: 'var(--navy)' }}>Your Full Name</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Ramesh Kulkarni"
                      value={leadForm.name}
                      onChange={e => setLeadForm({ ...leadForm, name: e.target.value })}
                      style={{ width: '100%', padding: '9px 12px', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-color)', outline: 'none' }}
                    />
                  </div>

                  <div style={{ marginBottom: '12px' }}>
                    <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, marginBottom: '4px', color: 'var(--navy)' }}>Mobile Number (+91)</label>
                    <input
                      type="tel"
                      required
                      maxLength={10}
                      placeholder="98765 43210"
                      value={leadForm.phone}
                      onChange={e => setLeadForm({ ...leadForm, phone: e.target.value.replace(/\D/g, '') })}
                      style={{ width: '100%', padding: '9px 12px', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-color)', outline: 'none' }}
                    />
                  </div>

                  <div style={{ marginBottom: '12px' }}>
                    <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, marginBottom: '4px', color: 'var(--navy)' }}>Preferred City</label>
                    <select
                      value={leadForm.city}
                      onChange={e => setLeadForm({ ...leadForm, city: e.target.value })}
                      style={{ width: '100%', padding: '9px 12px', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-color)', outline: 'none', background: 'var(--white)' }}
                    >
                      <option value="Mumbai">Mumbai</option>
                      <option value="Pune">Pune</option>
                      <option value="Bengaluru">Bengaluru</option>
                      <option value="Delhi NCR">Delhi NCR</option>
                      <option value="Hyderabad">Hyderabad</option>
                      <option value="Goa">Goa</option>
                    </select>
                  </div>

                  <div style={{ marginBottom: '18px' }}>
                    <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, marginBottom: '4px', color: 'var(--navy)' }}>Budget Range</label>
                    <select
                      value={leadForm.budget}
                      onChange={e => setLeadForm({ ...leadForm, budget: e.target.value })}
                      style={{ width: '100%', padding: '9px 12px', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-color)', outline: 'none', background: 'var(--white)' }}
                    >
                      <option value="Under ₹50 Lakh">Under ₹50 Lakh</option>
                      <option value="₹50 Lakh - ₹1 Cr">₹50 Lakh - ₹1 Cr</option>
                      <option value="₹1 Cr - ₹2.5 Cr">₹1 Cr - ₹2.5 Cr</option>
                      <option value="Above ₹2.5 Cr (Luxury)">Above ₹2.5 Cr (Luxury)</option>
                    </select>
                  </div>

                  <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '11px' }}>
                    Submit Callback Request
                  </button>
                </form>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
