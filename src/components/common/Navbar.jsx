import React, { useState, useEffect } from 'react';
import { Link, NavLink } from 'react-router-dom';
import {
  Building2, Menu, X,
  ShieldCheck, ChevronDown, KeyRound, Bed, Building, Map
} from 'lucide-react';
import { useProperty } from '../../context/PropertyContext';
import { useAuth } from '../../context/AuthContext';
import IndstateLogo from './IndstateLogo';

export default function Navbar() {
  const { compareList } = useProperty();
  const { user, logout } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [propertiesDropdown, setPropertiesDropdown] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const userInitials = (user?.full_name || user?.name || user?.username || 'U')
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join('');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const dropdownItemStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    padding: '9px 16px',
    fontSize: '13px',
    fontWeight: 500,
    color: 'var(--navy)'
  };

  return (
    <header className={`header-main ${isScrolled ? 'is-scrolled' : ''}`}>
      <div className="container">
        <div className="nav-container">
          {/* Official Brand Logo */}
          <Link to="/" className="logo-wrap" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center' }}>
            <IndstateLogo height={isScrolled ? 42 : 48} />
          </Link>

          {/* Desktop Navigation Links */}
          <nav>
            <ul className="nav-menu">
              <li>
                <NavLink to="/" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
                  Home
                </NavLink>
              </li>

              {/* Properties Dropdown */}
              <li
                style={{ position: 'relative' }}
                onMouseEnter={() => setPropertiesDropdown(true)}
                onMouseLeave={() => setPropertiesDropdown(false)}
              >
                <NavLink
                  to="/properties"
                  className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                >
                  Properties <ChevronDown size={14} color="var(--navy)" />
                </NavLink>

                {propertiesDropdown && (
                  <div
                    style={{
                      position: 'absolute',
                      top: '100%',
                      left: 0,
                      background: 'var(--white)',
                      minWidth: '240px',
                      borderRadius: 'var(--radius-md)',
                      boxShadow: 'var(--shadow-lg)',
                      border: '1px solid var(--border-color)',
                      padding: '6px 0',
                      zIndex: 100,
                      animation: 'fadeIn 0.2s ease-out'
                    }}
                  >
                    <Link to="/properties?purpose=Buy" style={dropdownItemStyle}>
                      <Building2 size={14} color="var(--navy)" />
                      <span>Buy Residential (Flats & Villas)</span>
                    </Link>
                    <Link to="/properties?purpose=Rent" style={dropdownItemStyle}>
                      <KeyRound size={14} color="var(--navy)" />
                      <span>Rent Homes & Apartments</span>
                    </Link>
                    <Link to="/properties?purpose=PG-Co-living" style={dropdownItemStyle}>
                      <Bed size={14} color="var(--navy)" />
                      <span>PG & Techie Co-Living</span>
                    </Link>
                    <Link to="/properties?purpose=Commercial" style={dropdownItemStyle}>
                      <Building size={14} color="var(--navy)" />
                      <span>Commercial Offices & Retail</span>
                    </Link>
                    <Link to="/properties?purpose=Plots" style={dropdownItemStyle}>
                      <Map size={14} color="var(--navy)" />
                      <span>Residential & Industrial Plots</span>
                    </Link>
                    <div style={{ height: '1px', background: 'var(--border-light)', margin: '4px 0' }} />
                    <Link to="/properties?reraOnly=true" style={{ ...dropdownItemStyle, fontWeight: 600 }}>
                      <ShieldCheck size={14} color="var(--brass)" />
                      <span>100% RERA Verified Only</span>
                    </Link>
                  </div>
                )}
              </li>

              <li>
                <NavLink to="/agents" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
                  Verified Agents
                </NavLink>
              </li>

              <li>
                <NavLink to="/calculator" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
                  EMI Calculator
                </NavLink>
              </li>

              <li>
                <NavLink to="/compare" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
                  Compare {compareList.length > 0 && (
                    <span style={{ background: 'var(--navy)', color: 'var(--white)', borderBottom: '1.5px solid var(--brass)', fontSize: '11px', fontWeight: 600, padding: '1px 6px', borderRadius: 'var(--radius-sm)' }}>
                      {compareList.length}
                    </span>
                  )}
                </NavLink>
              </li>

              <li>
                <NavLink to="/blog" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
                  Market News
                </NavLink>
              </li>

              <li>
                <NavLink to="/rera-disclaimer" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
                  RERA Compliance
                </NavLink>
              </li>
            </ul>
          </nav>

          {/* Mobile Hamburger Button */}
          <div className="nav-actions">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="mobile-menu-toggle"
              aria-label="Toggle navigation"
            >
              {mobileMenuOpen ? <X size={24} color="var(--navy)" /> : <Menu size={24} color="var(--navy)" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Backdrop & Menu */}
      {mobileMenuOpen && (
        <>
          <div
            className="mobile-nav-backdrop"
            onClick={() => setMobileMenuOpen(false)}
            style={{
              position: 'fixed',
              top: '64px',
              left: 0,
              right: 0,
              bottom: 0,
              background: 'color-mix(in srgb, var(--navy) 45%, transparent)',
              zIndex: 998,
              animation: 'fadeIn 0.2s ease-out'
            }}
          />
          <div
            className="mobile-nav-drawer"
            style={{
              position: 'relative',
              zIndex: 999,
              background: 'var(--white)',
              borderTop: '1px solid var(--border-color)',
              padding: '16px 20px 28px 20px',
              display: 'flex',
              flexDirection: 'column',
              gap: '6px',
              boxShadow: 'var(--shadow-xl)',
              maxHeight: 'calc(100dvh - 64px)',
              overflowY: 'auto',
              WebkitOverflowScrolling: 'touch',
              animation: 'slideDown 0.22s var(--ease-smooth)'
            }}
          >
            {user ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', padding: '12px 14px', background: 'var(--bg-tint-subtle)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)', marginBottom: '6px' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <span
                      aria-hidden="true"
                      style={{
                        width: '34px',
                        height: '34px',
                        borderRadius: '50%',
                        background: 'var(--navy)',
                        color: 'var(--white)',
                        border: '1.5px solid var(--brass)',
                        fontSize: '13px',
                        fontWeight: 600,
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0
                      }}
                    >
                      {userInitials}
                    </span>
                    <div>
                      <span style={{ fontWeight: 600, fontSize: '14px', color: 'var(--navy)', display: 'block' }}>{user.full_name || user.name || 'My Account'}</span>
                      <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
                        {user.username ? `@${user.username} • ` : ''}{user.state || 'India'}
                      </span>
                    </div>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '8px', marginTop: '6px' }}>
                  <Link
                    to="/dashboard"
                    onClick={() => setMobileMenuOpen(false)}
                    className="btn btn-outline btn-sm"
                    style={{ flex: 1, minHeight: '36px', justifyContent: 'center' }}
                  >
                    Dashboard
                  </Link>
                  <Link
                    to="/profile"
                    onClick={() => setMobileMenuOpen(false)}
                    className="btn btn-outline btn-sm"
                    style={{ flex: 1, minHeight: '36px', justifyContent: 'center' }}
                  >
                    Profile
                  </Link>
                  <button
                    onClick={() => {
                      setMobileMenuOpen(false);
                      logout();
                    }}
                    className="btn btn-outline btn-sm"
                    style={{ padding: '6px 12px', fontSize: '12px', fontWeight: 500 }}
                  >
                    Logout
                  </button>
                </div>
              </div>
            ) : (
              <Link
                to="/login"
                onClick={() => setMobileMenuOpen(false)}
                className="btn btn-outline"
                style={{ width: '100%', minHeight: '44px', justifyContent: 'center', marginBottom: '6px', fontWeight: 600 }}
              >
                Login
              </Link>
            )}

            <Link to="/" onClick={() => setMobileMenuOpen(false)} className="mobile-nav-link">Home</Link>
            <Link to="/properties?purpose=Buy" onClick={() => setMobileMenuOpen(false)} className="mobile-nav-link">Buy Residential (Flats & Villas)</Link>
            <Link to="/properties?purpose=Rent" onClick={() => setMobileMenuOpen(false)} className="mobile-nav-link">Rent Homes & Apartments</Link>
            <Link to="/properties?purpose=PG-Co-living" onClick={() => setMobileMenuOpen(false)} className="mobile-nav-link">PG & Co-living</Link>
            <Link to="/properties?purpose=Commercial" onClick={() => setMobileMenuOpen(false)} className="mobile-nav-link">Commercial Spaces</Link>
            <Link to="/properties?reraOnly=true" onClick={() => setMobileMenuOpen(false)} className="mobile-nav-link" style={{ fontWeight: 600 }}>100% RERA Verified Only</Link>
            <Link to="/agents" onClick={() => setMobileMenuOpen(false)} className="mobile-nav-link">Verified Agents</Link>
            <Link to="/calculator" onClick={() => setMobileMenuOpen(false)} className="mobile-nav-link">EMI Calculator</Link>
            <Link to="/compare" onClick={() => setMobileMenuOpen(false)} className="mobile-nav-link">Compare Properties ({compareList.length})</Link>
            <Link to="/blog" onClick={() => setMobileMenuOpen(false)} className="mobile-nav-link">Market News</Link>
            <Link to="/rera-disclaimer" onClick={() => setMobileMenuOpen(false)} className="mobile-nav-link">RERA Compliance</Link>

            <div style={{ height: '1px', background: 'var(--border-light)', margin: '6px 0' }} />

            <Link
              to="/add-property"
              onClick={() => setMobileMenuOpen(false)}
              className="btn btn-primary"
              style={{ minHeight: '44px', justifyContent: 'center', fontWeight: 600 }}
            >
              + Post Free Property Ad
            </Link>
          </div>
        </>
      )}

      <style>{`
        .mobile-menu-toggle {
          display: none;
          align-items: center;
          justify-content: center;
          min-width: 42px;
          min-height: 42px;
          padding: 8px;
          border-radius: var(--radius-md);
          border: 1px solid var(--border-color);
          background: transparent;
          color: var(--navy);
          cursor: pointer;
        }
        .mobile-nav-link {
          padding: 10px 14px;
          border-radius: var(--radius-md);
          font-size: 15px;
          font-weight: 500;
          color: var(--navy);
          text-decoration: none;
          min-height: 44px;
          display: flex;
          align-items: center;
          transition: background 0.15s ease;
        }
        .mobile-nav-link:hover, .mobile-nav-link:active {
          background: var(--bg-tint-subtle);
          color: var(--navy);
        }
        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-6px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @media (max-width: 1024px) {
          .mobile-menu-toggle {
            display: flex !important;
          }
          .nav-action-desktop-only {
            display: none !important;
          }
        }
      `}</style>
    </header>
  );
}
