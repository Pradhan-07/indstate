import React from 'react';
import { Phone, Mail, User, LogIn, PlusCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { triggerCallNotification } from '../../services/leadNotificationService';

export default function TopBar() {
  const { user, isLoading, logout } = useAuth();

  return (
    <div className="top-bar">
      <div className="container">
        <div className="top-bar-inner">
          <div className="top-bar-left">
            <a
              href="https://wa.me/916207211360"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => {
                triggerCallNotification({
                  source: 'Header: TopBar Helpline Link',
                  context: 'Visitor clicked Helpline No. WhatsApp in top header'
                });
              }}
              className="top-bar-item"
              title="Chat on WhatsApp"
            >
              <Phone size={13} color="var(--brass)" />
              <span>Helpline No.: <strong>+91 6207 211 360</strong></span>
            </a>
            <a
              href="mailto:ind.state.build@gmail.com"
              className="top-bar-item"
              title="Send an email"
            >
              <Mail size={13} color="var(--brass)" />
              <span>ind.state.build@gmail.com</span>
            </a>
          </div>

          <div className="top-bar-right">
            <span className="top-bar-item" style={{ color: 'color-mix(in srgb, var(--brass) 75%, var(--white))' }}>
              India Edition (INR ₹)
            </span>

            {isLoading ? (
              <span className="top-bar-item" style={{ opacity: 0.7, fontSize: '12px' }}>
                Connecting...
              </span>
            ) : user ? (
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <Link to="/dashboard" className="top-bar-item" style={{ fontWeight: 500 }}>
                  <User size={13} color="var(--brass)" />
                  <span>{user.name} ({user.role})</span>
                </Link>
                <button
                  onClick={logout}
                  style={{ color: 'var(--text-on-navy-muted)', fontSize: '12px', textDecoration: 'underline', background: 'none', border: 'none', cursor: 'pointer' }}
                >
                  Logout
                </button>
              </div>
            ) : (
              <Link
                to="/login"
                className="top-bar-item"
                style={{ fontWeight: 500 }}
              >
                <LogIn size={13} color="var(--brass)" />
                <span>Login</span>
              </Link>
            )}

            <Link
              to="/add-property"
              style={{
                background: 'color-mix(in srgb, var(--white) 10%, var(--navy))',
                border: '1px solid var(--brass)',
                color: 'var(--white)',
                padding: '4px 12px',
                borderRadius: 'var(--radius-sm)',
                fontSize: '12px',
                fontWeight: 500,
                display: 'inline-flex',
                alignItems: 'center',
                gap: '5px'
              }}
            >
              <PlusCircle size={13} color="var(--brass)" />
              <span>Post Free Property Ad</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
