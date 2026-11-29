import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import AuthExperience from '../auth/AuthExperience';

export default function AuthModal() {
  const {
    isAuthModalOpen,
    closeAuthModal,
    authMode,
    redirectPath,
    setRedirectPath
  } = useAuth();

  const navigate = useNavigate();

  if (!isAuthModalOpen) return null;

  const initialMode =
    authMode === 'register' || authMode === 'signup'
      ? 'signup'
      : authMode === 'forgot-password' || authMode === 'forgot'
        ? 'forgot'
        : 'login';

  const handleSuccess = (destination) => {
    closeAuthModal();
    const dest = redirectPath || destination;
    if (redirectPath) {
      setRedirectPath(null);
    }
    if (dest) {
      navigate(dest);
    }
  };

  return (
    <div className="modal-overlay" onClick={closeAuthModal}>
      <div
        className="modal-content"
        onClick={(e) => e.stopPropagation()}
        style={{
          maxWidth: '480px',
          width: '94%',
          maxHeight: '90vh',
          overflowY: 'auto',
          padding: 0,
          borderRadius: 'var(--radius-lg)',
          boxShadow: 'var(--shadow-xl)',
          position: 'relative'
        }}
      >
        <AuthExperience
          key={initialMode}
          isModal
          initialMode={initialMode}
          redirectTo={redirectPath || '/'}
          onSuccess={handleSuccess}
          onClose={closeAuthModal}
        />
      </div>
    </div>
  );
}
