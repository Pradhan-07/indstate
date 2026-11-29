import React, { useState, useEffect } from 'react';
import { ShieldCheck, AlertCircle, X } from 'lucide-react';
import { INDIAN_STATES, UNION_TERRITORIES } from '../../data/indianStatesAndCities';
import IndstateLogo from '../common/IndstateLogo';

export default function GoogleAuthPromptModal({ isOpen, user, onSave, isLoading }) {
  const [fullName, setFullName] = useState('');
  const [selectedState, setSelectedState] = useState('');
  const [city, setCity] = useState('');
  const [phone, setPhone] = useState('');
  const [error, setError] = useState('');
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    if (user) {
      const metaName = user.user_metadata?.full_name || user.user_metadata?.name || user.name || '';
      const metaPhone = user.user_metadata?.phone || user.phone || '';
      if (metaName && !fullName) setFullName(metaName);
      if (metaPhone && !phone) setPhone(metaPhone);
      if (user.state && !selectedState) setSelectedState(user.state);
    }
  }, [user]);

  if (!isOpen || dismissed) return null;

  const stateObj = INDIAN_STATES.find(s => s.name === selectedState);
  const citySuggestions = stateObj ? stateObj.cities.map(c => c.name) : [];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!selectedState || !selectedState.trim()) {
      setError('State is required. Please select your Indian State or Union Territory.');
      return;
    }
    setError('');
    onSave({
      fullName: (fullName || user?.name || 'Member').trim(),
      state: selectedState.trim(),
      city: city.trim(),
      phone: phone.trim()
    });
  };

  const handleSkip = () => {
    onSave({
      fullName: (fullName || user?.name || 'Member').trim(),
      state: selectedState.trim() || 'Maharashtra',
      city: city.trim() || 'Mumbai',
      phone: phone.trim()
    });
    setDismissed(true);
  };

  return (
    <div className="modal-overlay" style={{ zIndex: 10000 }}>
      <div
        className="modal-content"
        onClick={e => e.stopPropagation()}
        style={{ maxWidth: '460px', padding: '32px', position: 'relative' }}
      >
        <button
          onClick={handleSkip}
          aria-label="Close"
          style={{
            position: 'absolute',
            top: '16px',
            right: '16px',
            background: 'none',
            border: 'none',
            color: 'var(--navy)',
            cursor: 'pointer'
          }}
        >
          <X size={18} />
        </button>

        <div style={{ textAlign: 'center', marginBottom: '20px' }}>
          <div style={{ marginBottom: '12px' }}>
            <IndstateLogo height={38} />
          </div>
          <h3 style={{ fontSize: '20px', color: 'var(--navy)', fontWeight: 600, margin: 0 }}>
            Complete your INDSTATE profile
          </h3>
          <p style={{ fontSize: '13px', color: 'var(--text-muted)', marginTop: '6px', marginBottom: 0 }}>
            Welcome, <strong>{fullName || user?.email}</strong>! Please select your state for localized RERA compliance.
          </p>
        </div>

        {error && (
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              padding: '10px 14px',
              background: 'var(--bg-brass-tint)',
              border: '1px solid var(--brass)',
              borderRadius: 'var(--radius-md)',
              color: 'var(--navy)',
              fontSize: '13px',
              marginBottom: '16px'
            }}
          >
            <AlertCircle size={16} color="var(--brass)" style={{ flexShrink: 0 }} />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: '14px' }}>
            <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, marginBottom: '6px', color: 'var(--navy)' }}>
              Full Name
            </label>
            <input
              type="text"
              placeholder="Enter your full name"
              value={fullName}
              onChange={e => setFullName(e.target.value)}
              style={{
                width: '100%',
                padding: '10px 14px',
                borderRadius: 'var(--radius-md)',
                border: '1px solid var(--border-color)',
                fontSize: '14px',
                outline: 'none',
                color: 'var(--navy)'
              }}
            />
          </div>

          <div style={{ marginBottom: '14px' }}>
            <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, marginBottom: '6px', color: 'var(--navy)' }}>
              State * <span style={{ color: 'var(--text-muted)', fontWeight: 400 }}>(Required)</span>
            </label>
            <select
              value={selectedState}
              onChange={e => {
                setSelectedState(e.target.value);
                setCity('');
                if (error) setError('');
              }}
              required
              style={{
                width: '100%',
                padding: '10px 14px',
                borderRadius: 'var(--radius-md)',
                border: '1px solid var(--border-color)',
                background: 'var(--white)',
                fontSize: '14px',
                outline: 'none',
                color: selectedState ? 'var(--navy)' : 'var(--text-muted)'
              }}
            >
              <option value="">-- Select Indian State / UT --</option>
              <optgroup label="States (28)">
                {INDIAN_STATES.map(s => (
                  <option key={s.code} value={s.name}>
                    {s.name} ({s.code})
                  </option>
                ))}
              </optgroup>
              <optgroup label="Union Territories (8)">
                {UNION_TERRITORIES.map(s => (
                  <option key={s.code} value={s.name}>
                    {s.name} ({s.code})
                  </option>
                ))}
              </optgroup>
            </select>
          </div>

          <div style={{ marginBottom: '14px' }}>
            <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, marginBottom: '6px', color: 'var(--navy)' }}>
              City
            </label>
            <input
              type="text"
              list="google-city-suggestions"
              placeholder="e.g. Mumbai, Bengaluru, Pune"
              value={city}
              onChange={e => setCity(e.target.value)}
              style={{
                width: '100%',
                padding: '10px 14px',
                borderRadius: 'var(--radius-md)',
                border: '1px solid var(--border-color)',
                fontSize: '14px',
                outline: 'none',
                color: 'var(--navy)'
              }}
            />
            {citySuggestions.length > 0 && (
              <datalist id="google-city-suggestions">
                {citySuggestions.map(cityName => (
                  <option key={cityName} value={cityName} />
                ))}
              </datalist>
            )}
          </div>

          <div style={{ marginBottom: '22px' }}>
            <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, marginBottom: '6px', color: 'var(--navy)' }}>
              Phone Number
            </label>
            <input
              type="tel"
              placeholder="e.g. +91 98765 43210"
              value={phone}
              onChange={e => setPhone(e.target.value)}
              style={{
                width: '100%',
                padding: '10px 14px',
                borderRadius: 'var(--radius-md)',
                border: '1px solid var(--border-color)',
                fontSize: '14px',
                outline: 'none',
                color: 'var(--navy)'
              }}
            />
          </div>

          <button
            type="submit"
            disabled={isLoading || !selectedState}
            className="btn btn-primary"
            style={{
              width: '100%',
              padding: '12px',
              fontSize: '14px',
              fontWeight: 600,
              opacity: !selectedState ? 0.6 : 1,
              cursor: !selectedState ? 'not-allowed' : 'pointer'
            }}
          >
            {isLoading ? 'Saving...' : 'Save & Continue'}
          </button>
        </form>

        <div style={{ marginTop: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px', fontSize: '12px', color: 'var(--navy)' }}>
          <ShieldCheck size={14} color="var(--brass)" />
          <span>100% RERA Verified Platform</span>
        </div>
      </div>
    </div>
  );
}
