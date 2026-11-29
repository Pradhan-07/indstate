import React from 'react';
import { useSearchParams } from 'react-router-dom';
import AuthExperience from '../components/auth/AuthExperience';

export default function ForgotPasswordPage() {
  const [searchParams] = useSearchParams();
  const redirectTarget = searchParams.get('redirect') || '/';

  return <AuthExperience initialMode="forgot" redirectTo={redirectTarget} />;
}
