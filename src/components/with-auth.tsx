
"use client";

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/auth-context';

export default function withAuth<P extends object>(WrappedComponent: React.ComponentType<P>) {
  const WithAuth: React.FC<P> = (props) => {
    const { user, loading } = useAuth();
    const router = useRouter();

    useEffect(() => {
      if (!loading && !user) {
        router.replace('/auth');
      }
    }, [user, loading, router]);

    if (loading || !user) {
      // You can render a loading spinner here
      return <div className="flex items-center justify-center min-h-screen">Loading...</div>;
    }

    return <WrappedComponent {...props} />;
  };

  return WithAuth;
}
