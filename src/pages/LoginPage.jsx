import React from 'react';
import { useSearchParams } from 'react-router-dom';
import AuthExperience from '../components/auth/AuthExperience';

export default function LoginPage() {
  const [searchParams] = useSearchParams();
  const redirectTarget = searchParams.get('redirect') || '/';
  const initialTab = searchParams.get('mode') === 'signup' ? 'signup' : 'login';

  return <AuthExperience key={initialTab} initialMode={initialTab} redirectTo={redirectTarget} />;
}
