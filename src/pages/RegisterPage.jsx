import React from 'react';
import { useSearchParams } from 'react-router-dom';
import AuthExperience from '../components/auth/AuthExperience';

export default function RegisterPage() {
  const [searchParams] = useSearchParams();
  const redirectTarget = searchParams.get('redirect') || '/';

  return <AuthExperience initialMode="signup" redirectTo={redirectTarget} />;
}
